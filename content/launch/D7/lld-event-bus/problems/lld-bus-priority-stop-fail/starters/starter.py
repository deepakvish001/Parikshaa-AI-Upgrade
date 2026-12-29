class Handler:
    def handle(self, event):
        raise NotImplementedError


class Report:
    def __init__(self, called, failed, stopped):
        self.called, self.failed, self.stopped = called, failed, stopped


class EventBus:
    def __init__(self):
        pass  # TODO

    def subscribe(self, handler, priority):
        return 0

    def cancel(self, id):
        return False

    def publish(self, event):
        return Report(0, 0, False)

    def failures(self):
        return []


# ---- The program around your classes. ----
class Log(Handler):
    def __init__(self, name, word=""):
        self.name, self.word = name, word

    def handle(self, event):
        print(self.name)
        return False


class Stop(Log):
    def handle(self, event):
        super().handle(event)
        return event == self.word


class Break(Log):
    def handle(self, event):
        super().handle(event)
        if event == self.word:
            raise RuntimeError("broken")
        return False


def main():
    bus = EventBus()
    kinds = {"log": Log, "stop": Stop, "break": Break}
    handler = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            bus = EventBus()
        elif name in kinds:
            handler = kinds[name](a[0], *a[2:])
            print(bus.subscribe(handler, int(a[1])))
        elif name == "again":
            print(bus.subscribe(handler, int(a[0])))
        elif name == "cancel":
            print("ok" if bus.cancel(int(a[0])) else "no")
        elif name == "emit":
            r = bus.publish(a[0])
            print(r.called, r.failed, "yes" if r.stopped else "no")
        else:
            got = bus.failures()
            print(*got or "-")
            got.clear()


main()
