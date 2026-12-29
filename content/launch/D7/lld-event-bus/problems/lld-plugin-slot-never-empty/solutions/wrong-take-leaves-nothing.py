class Plugin:
    def name(self):
        raise NotImplementedError

    def change(self, amount):
        raise NotImplementedError

    def told(self, paid):
        raise NotImplementedError


class NoPlugin(Plugin):
    def name(self):
        return "none"

    def change(self, amount):
        return amount

    def told(self, paid):
        pass


class Slot:
    def __init__(self):
        self._plugin = NoPlugin()

    def put(self, plugin):
        before = self._plugin
        self._plugin = NoPlugin() if plugin is None else plugin
        return before

    def take(self):
        before, self._plugin = self._plugin, None
        return before

    def current(self):
        return self._plugin


class Till:
    def __init__(self, slot):
        self._slot = slot
        self._takings = 0

    def sell(self, amount):
        plugin = self._slot.current()
        paid = plugin.change(amount)
        self._takings += paid
        plugin.told(paid)
        return paid

    def takings(self):
        return self._takings


# ---- The program around your classes. ----
class Off(Plugin):
    def __init__(self, name, n):
        self._name, self.n = name, n

    def name(self):
        return self._name

    def change(self, amount):
        return max(0, amount - self.n)

    def told(self, paid):
        print(self._name, paid)


class Half(Off):
    def __init__(self, name, n, slot):
        super().__init__(name, n)
        self.slot = slot

    def change(self, amount):
        self.n -= 1
        if self.n == 0:
            self.slot.take()
        return amount // 2


def main():
    slot = Slot()
    tills = []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "till":
            tills.append(Till(slot))
        elif name == "off":
            print(slot.put(Off(a[0], int(a[1]))).name())
        elif name == "half":
            print(slot.put(Half(a[0], int(a[1]), slot)).name())
        elif name == "clear":
            print(slot.put(None).name())
        elif name == "take":
            print(slot.take().name())
        elif name == "who":
            print(slot.current().name())
        elif name == "sell":
            print(tills[int(a[0]) - 1].sell(int(a[1])))
        else:
            print(tills[int(a[0]) - 1].takings())


main()
