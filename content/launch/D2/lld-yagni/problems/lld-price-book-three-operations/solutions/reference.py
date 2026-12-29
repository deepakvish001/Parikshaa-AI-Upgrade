class Disk:
    def write(self, line):
        raise NotImplementedError


class PriceBook:
    def __init__(self, disk):
        self._disk = disk
        self._prices = {}

    def set(self, name, price):
        if self._prices.get(name) == price:
            return
        self._prices[name] = price
        self._disk.write(f"set {name} {price}")

    def get(self, name):
        return self._prices.get(name, -1)

    def remove(self, name):
        if name not in self._prices:
            return False
        del self._prices[name]
        self._disk.write(f"remove {name}")
        return True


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
