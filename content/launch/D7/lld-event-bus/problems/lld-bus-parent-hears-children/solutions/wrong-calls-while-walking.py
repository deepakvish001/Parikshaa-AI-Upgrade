class Event:
    def __init__(self, type, text):
        self.type, self.text = type, text


class Handler:
    def handle(self, event):
        raise NotImplementedError


class EventBus:
    def __init__(self):
        self._parent = {}
        self._subs = {}
        self._last_id = 0

    def add_type(self, name, parent):
        if name in self._parent or (parent != "-" and parent not in self._parent):
            return False
        self._parent[name] = parent
        self._subs[name] = []
        return True

    def subscribe(self, type, handler):
        if type not in self._parent:
            return 0
        self._last_id += 1
        self._subs[type].append((self._last_id, handler))
        return self._last_id

    def unsubscribe(self, id):
        for subs in self._subs.values():
            for sub in subs:
                if sub[0] == id:
                    subs.remove(sub)
                    return True
        return False

    def publish(self, event):
        if event.type not in self._parent:
            return -1
        called, type = [], event.type
        while type != "-":
            for _, handler in self._subs[type]:
                if handler not in called:
                    called.append(handler)
                    handler.handle(event)
            type = self._parent[type]
        return len(called)

    def _hearers(self, type):
        found = []
        while type != "-":
            for _, handler in self._subs[type]:
                if handler not in found:
                    found.append(handler)
            type = self._parent[type]
        return found


# ---- The program around your classes. ----
class Logger(Handler):
    def __init__(self, name):
        self.name = name

    def handle(self, event):
        print(self.name, event.type, event.text)


class Once(Logger):
    def __init__(self, name, bus):
        super().__init__(name)
        self.bus, self.id = bus, 0

    def handle(self, event):
        super().handle(event)
        self.bus.unsubscribe(self.id)


def main():
    buses = {"1": EventBus(), "2": EventBus()}
    bus = buses["1"]
    loggers = {}
    for _ in range(int(input())):
        name, a, *b = input().split()
        if name == "bus":
            bus = buses[a]
        elif name == "type":
            print("ok" if bus.add_type(a, b[0]) else "no")
        elif name == "on":
            print(bus.subscribe(a, loggers.setdefault(b[0], Logger(b[0]))))
        elif name == "once":
            once = Once(b[0], bus)
            once.id = bus.subscribe(a, once)
            print(once.id)
        elif name == "off":
            print("ok" if bus.unsubscribe(int(a)) else "no")
        else:
            print(bus.publish(Event(a, b[0])))


main()
