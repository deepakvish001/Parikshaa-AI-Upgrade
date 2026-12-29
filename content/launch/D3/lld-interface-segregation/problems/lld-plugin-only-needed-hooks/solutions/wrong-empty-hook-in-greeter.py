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


class Greeter(Plugin, StartHook, StopHook):
    def on_stop(self):
        pass

    def __init__(self, name, log):
        self._name, self._log = name, log

    def name(self):
        return self._name

    def on_start(self):
        self._log.write(f"{self._name} hello")


class SaveCounter(Plugin, SaveHook, StopHook):
    def __init__(self, name, log):
        self._name, self._log, self._count = name, log, 0

    def name(self):
        return self._name

    def on_save(self, file):
        self._count += 1

    def on_stop(self):
        self._log.write(f"{self._name} saved {self._count}")
        self._count = 0


class PluginHost:
    def __init__(self):
        self._names = set()
        self._starts, self._saves, self._stops = [], [], []
        self._running = False

    def add(self, plugin):
        if plugin.name() in self._names:
            return False
        self._names.add(plugin.name())
        if isinstance(plugin, SaveHook):
            self._saves.append(plugin)
        if isinstance(plugin, StopHook):
            self._stops.append(plugin)
        if isinstance(plugin, StartHook):
            self._starts.append(plugin)
            if self._running:
                plugin.on_start()
        return True

    def start(self):
        if self._running:
            return False
        self._running = True
        for hook in self._starts:
            hook.on_start()
        return True

    def save(self, file):
        if not self._running:
            return False
        for hook in self._saves:
            hook.on_save(file)
        return True

    def stop(self):
        if not self._running:
            return False
        self._running = False
        for hook in reversed(self._stops):
            hook.on_stop()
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
