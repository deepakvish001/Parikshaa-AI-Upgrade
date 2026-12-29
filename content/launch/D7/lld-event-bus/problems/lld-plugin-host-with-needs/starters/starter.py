class Plugin:
    def name(self):
        raise NotImplementedError

    def needs(self):
        raise NotImplementedError

    def start(self):
        raise NotImplementedError

    def stop(self):
        raise NotImplementedError


class PluginHost:
    def __init__(self):
        pass  # TODO

    def add(self, plugin):
        return False

    def start_all(self):
        return []

    def stop(self, name):
        return []

    def stop_all(self):
        return []

    def state(self, name):
        return ""

    def running(self):
        return []


# ---- The program around your classes. ----
class Part(Plugin):
    def __init__(self, name, fails, needs):
        self._name, self.fails, self._needs = name, fails, needs

    def name(self):
        return self._name

    def needs(self):
        return self._needs

    def start(self):
        self.fails -= 1
        print(("!" if self.fails >= 0 else "+") + self._name)
        return self.fails < 0

    def stop(self):
        print("-" + self._name)


def main():
    host = PluginHost()
    for _ in range(int(input())):
        cmd, *a = input().split()
        if cmd == "new":
            host = PluginHost()
        elif cmd == "add":
            print("ok" if host.add(Part(a[0], int(a[1]), a[3:])) else "no")
        elif cmd == "state":
            print(host.state(a[0]))
        else:
            if cmd == "start":
                names = host.start_all()
            elif cmd == "stop":
                names = host.stop(a[0])
            elif cmd == "stopall":
                names = host.stop_all()
            else:
                names = host.running()
            print(*names or "-")
            names.clear()


main()
