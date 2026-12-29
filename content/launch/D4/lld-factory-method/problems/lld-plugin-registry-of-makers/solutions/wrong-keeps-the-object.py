class Plugin:
    def handle(self, number):
        raise NotImplementedError


# A maker is any function: setting -> a new Plugin

class PluginRegistry:
    def __init__(self):
        self._makers = {}

    def register(self, name, maker):
        if name in self._makers:
            return False
        self._makers[name] = maker
        return True

    def unregister(self, name):
        return self._makers.pop(name, None) is not None

    def create(self, name, setting):
        maker = self._makers.get(name)
        if maker is None:
            return None
        self._ready = getattr(self, "_ready", {})
        if name not in self._ready:
            self._ready[name] = maker(setting)
        return self._ready[name]

    def names(self):
        return sorted(self._makers)


class RunningTotal(Plugin):
    def __init__(self, start):
        self._sum = start

    def handle(self, number):
        self._sum += number
        return self._sum

    @staticmethod
    def install(registry):
        return registry.register("total", RunningTotal)


class UpperLimit(Plugin):
    def __init__(self, limit):
        self._limit = limit

    def handle(self, number):
        return min(number, self._limit)

    @staticmethod
    def install(registry):
        return registry.register("limit", UpperLimit)


# ---- The program around your classes. ----
class Times(Plugin):
    calls = 0

    def __init__(self, setting):
        self.setting = setting

    def handle(self, number):
        return number * self.setting


def make_times(setting):
    Times.calls += 1
    return Times(setting)


def main():
    registry = PluginRegistry()
    items = {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "install":
            print("yes" if (RunningTotal if a[0] == "total" else UpperLimit).install(registry) else "no")
        elif name == "own":
            print("yes" if registry.register(a[0], make_times) else "no")
        elif name == "remove":
            print("yes" if registry.unregister(a[0]) else "no")
        elif name == "make":
            made = registry.create(a[1], int(a[2]))
            if made is not None:
                items[a[0]] = made
            print("refused" if made is None else "made")
        elif name == "send":
            print(items[a[0]].handle(int(a[1])) if a[0] in items else "none")
        elif name == "names":
            got = registry.names()
            print(" ".join(got) or "-")
            got.append("changed")
        else:
            print(Times.calls)


main()
