class Log:
    def write(self, line):
        print(line)


class Plugin:
    def name(self):
        raise NotImplementedError


class StartHook:
    def on_start(self):
        raise NotImplementedError


class SaveHook:
    def on_save(self, file):
        raise NotImplementedError


class StopHook:
    def on_stop(self):
        raise NotImplementedError


class FullPlugin(Plugin, StartHook, SaveHook, StopHook):
    """The old base class: all hooks, all empty."""

    def __init__(self, name, log):
        self._name, self.log = name, log

    def name(self):
        return self._name

    def on_start(self):
        pass

    def on_save(self, file):
        pass

    def on_stop(self):
        pass


class Greeter(FullPlugin):
    def on_start(self):
        self.log.write(f"{self._name} hello")


class SaveCounter(FullPlugin):
    count = 0

    def on_save(self, file):
        self.count += 1

    def on_stop(self):
        self.log.write(f"{self._name} saved {self.count}")
        self.count = 0


class PluginHost:
    def __init__(self):
        self.plugins = []
        self.running = False

    def add(self, plugin):
        if not isinstance(plugin, FullPlugin) or any(p.name() == plugin.name() for p in self.plugins):
            return False
        self.plugins.append(plugin)
        if self.running:
            plugin.on_start()
        return True

    def start(self):
        if self.running:
            return False
        self.running = True
        for p in self.plugins:
            p.on_start()
        return True

    def save(self, file):
        for p in self.plugins:
            if self.running:
                p.on_save(file)
        return self.running

    def stop(self):
        if not self.running:
            return False
        self.running = False
        for p in reversed(self.plugins):
            p.on_stop()
        return True


# ---- The program around your classes. ----
class Named(Plugin):
    def __init__(self, name, log):
        self.my_name, self.my_log = name, log

    def name(self):
        return self.my_name


class Door(Named, StartHook, StopHook):
    def on_start(self):
        self.my_log.write(f"{self.my_name} opened")

    def on_stop(self):
        self.my_log.write(f"{self.my_name} closed")


class Mirror(Named, SaveHook):
    def on_save(self, file):
        self.my_log.write(f"{self.my_name} copied {file}")


def main():
    kinds = {"greeter": Greeter, "counter": SaveCounter, "door": Door, "mirror": Mirror}
    roles = {"start": StartHook, "save": SaveHook, "stop": StopHook}
    log, host, known = Log(), PluginHost(), {}
    for _ in range(int(input())):
        what, *rest = input().split()
        if what in kinds:
            plugin = kinds[what](rest[0], log)
            print("added" if host.add(plugin) else "taken")
            known.setdefault(rest[0], plugin)
        elif what == "hooks":
            print(" ".join(r for r in roles if isinstance(known[rest[0]], roles[r])) or "-")
        else:
            print("ok" if getattr(host, what)(*rest) else "no")


main()
