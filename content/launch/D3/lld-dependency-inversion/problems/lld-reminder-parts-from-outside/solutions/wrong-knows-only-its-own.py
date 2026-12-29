class Clock:
    def now(self):
        raise NotImplementedError


class Sender:
    def send(self, who, text):
        raise NotImplementedError


class Reminder:
    def __init__(self, id, due, who, text):
        self.id, self.due, self.who, self.text = id, due, who, text


class ReminderStore:
    def add(self, due, who, text):
        raise NotImplementedError

    def waiting(self):
        raise NotImplementedError

    def remove(self, id):
        raise NotImplementedError


class ReminderService:
    def __init__(self, clock, sender, store):
        self._clock = clock
        self._sender = sender
        self._store = store
        self._mine = set()

    def remind(self, who, minutes, text):
        id = self._store.add(self._clock.now() + minutes, who, text)
        self._mine.add(id)
        return id

    def cancel(self, id):
        return self._store.remove(id)

    def tick(self):
        now = self._clock.now()
        due = [r for r in self._store.waiting() if r.due <= now and r.id in self._mine]
        due.sort(key=lambda r: (r.due, r.id))
        arrived = 0
        for r in due:
            if self._sender.send(r.who, r.text):
                self._store.remove(r.id)
                arrived += 1
        return arrived


# ---- The program around your class. ----
class HandClock(Clock):
    minute = 0

    def now(self):
        return self.minute


class Phones(Sender):
    def __init__(self, clock):
        self.clock, self.off, self.slow = clock, set(), 0

    def send(self, who, text):
        self.clock.minute += self.slow
        print(who, text, "failed" if who in self.off else "ok")
        return who not in self.off


class ListStore(ReminderStore):
    def __init__(self):
        self.kept, self.last = {}, 0

    def add(self, due, who, text):
        self.last += 1
        self.kept[self.last] = Reminder(self.last, due, who, text)
        return self.last

    def waiting(self):
        return list(self.kept.values())

    def remove(self, id):
        return self.kept.pop(id, None) is not None


def main():
    clock, store = HandClock(), ListStore()
    phones = Phones(clock)
    service = ReminderService(clock, phones, store)
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "wait":
            clock.minute += int(a[0])
        elif name == "remind":
            print(service.remind(a[0], int(a[1]), a[2]))
        elif name == "cancel":
            print("yes" if service.cancel(int(a[0])) else "no")
        elif name == "tick":
            print(service.tick())
        elif name == "off":
            phones.off.add(a[0])
        elif name == "on":
            phones.off.discard(a[0])
        elif name == "slow":
            phones.slow = int(a[0])
        else:
            service = ReminderService(clock, phones, store)


main()
