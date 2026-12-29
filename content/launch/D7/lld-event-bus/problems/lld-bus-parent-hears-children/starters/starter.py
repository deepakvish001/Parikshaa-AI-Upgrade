class Event:
    def __init__(self, type, text):
        self.type, self.text = type, text


class Handler:
    def handle(self, event):
        raise NotImplementedError


class EventBus:
    def __init__(self):
        pass  # TODO

    def add_type(self, name, parent):
        return False

    def subscribe(self, type, handler):
        return 0

    def unsubscribe(self, id):
        return False

    def publish(self, event):
        return 0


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
