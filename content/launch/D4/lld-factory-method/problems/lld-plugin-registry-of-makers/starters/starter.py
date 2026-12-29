class Plugin:
    def handle(self, number):
        raise NotImplementedError


# A maker is any function: setting -> a new Plugin

class PluginRegistry:
    def register(self, name, maker):
        return False  # TODO

    def unregister(self, name):
        return False

    def create(self, name, setting):
        return None

    def names(self):
        return []


class RunningTotal(Plugin):
    def __init__(self, start):
        pass

    def handle(self, number):
        return 0

    @staticmethod
    def install(registry):
        return False


class UpperLimit(Plugin):
    def __init__(self, limit):
        pass

    def handle(self, number):
        return 0

    @staticmethod
    def install(registry):
        return False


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
