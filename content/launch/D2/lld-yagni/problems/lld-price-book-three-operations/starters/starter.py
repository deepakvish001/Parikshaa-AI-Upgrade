class Disk:
    def write(self, line):
        raise NotImplementedError


class PriceBook:
    # TODO: one line on the disk for each real change; keep only what is needed
    def __init__(self, disk):
        self._disk = disk
        self._prices = {}
        self._queue = []
        self._hooks = []

    def set(self, name, price):
        self._prices[name] = price
        self._disk.write(f"set {name} {price}")
        self._changed("set", name)

    def get(self, name):
        return self._prices.get(name, -1)

    def remove(self, name):
        known = self._prices.pop(name, None) is not None
        self._disk.write(f"remove {name}")
        self._changed("remove", name)
        return known

    # Reads lines like "tea 10" from another program.
    def import_lines(self, lines):
        for line in lines:
            name, price = line.split()
            self.set(name, int(price))

    # Copies everything that changed into another book.
    def sync(self, other):
        for name in self._queue:
            if name in self._prices:
                other.set(name, self._prices[name])
            else:
                other.remove(name)
        self._queue = []

    # A hook is a function that hears about every change.
    def add_hook(self, hook):
        self._hooks.append(hook)

    def _changed(self, action, name):
        self._queue.append(name)
        self._disk.write(f"queue {name}")
        for hook in self._hooks:
            hook(action, name)


# ---- The program around your classes. ----
class LogDisk(Disk):
    def __init__(self):
        self.lines = []

    def write(self, line):
        self.lines.append(line)


def main():
    disks = {"a": LogDisk(), "b": LogDisk()}
    books = {shop: PriceBook(disk) for shop, disk in disks.items()}
    shop = "a"
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "shop":
            shop = a[0]
        elif name == "set":
            books[shop].set(a[0], int(a[1]))
        elif name == "get":
            print(books[shop].get(a[0]))
        elif name == "remove":
            print("yes" if books[shop].remove(a[0]) else "no")
        else:
            print(", ".join(disks[shop].lines) or "-")
            disks[shop].lines.clear()


main()
