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
        self._plugins = {}
        self._state = {}
        self._running = []

    def add(self, plugin):
        if plugin.name() in self._plugins:
            return False
        self._plugins[plugin.name()] = plugin
        self._state[plugin.name()] = "off"
        return True

    def start_all(self):
        before = len(self._running)
        tried = {name for name in self._plugins if self._state[name] == "failed"}
        for name in self._plugins:
            self._bring_up(name, tried)
        return self._running[before:]

    def _bring_up(self, name, tried):
        if self.state(name) in ("unknown", "running") or name in tried:
            return self.state(name) == "running"
        tried.add(name)
        plugin = self._plugins[name]
        self._state[name] = "blocked"
        ready = True
        for need in plugin.needs():
            if not self._bring_up(need, tried):
                ready = False
        if ready:
            if plugin.start():
                self._state[name] = "running"
                self._running.append(name)
            else:
                self._state[name] = "failed"
        return self._state[name] == "running"

    def stop(self, name):
        if self.state(name) != "running":
            return []
        going = [name]
        for other in self._running:
            if any(need in going for need in self._plugins[other].needs()):
                going.append(other)
        return self._halt(going)

    def stop_all(self):
        return self._halt(self._running)

    def _halt(self, going):
        order = [name for name in reversed(self._running) if name in going]
        for name in order:
            self._plugins[name].stop()
            self._state[name] = "off"
            self._running.remove(name)
        return order

    def state(self, name):
        return self._state.get(name, "unknown")

    def running(self):
        return list(self._running)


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
