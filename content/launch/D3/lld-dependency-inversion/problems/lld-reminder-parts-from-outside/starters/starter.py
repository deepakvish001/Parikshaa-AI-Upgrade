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
        # TODO: use what is handed in
        self._minute = 0  # one tick is one minute
        self._list = []

    def remind(self, who, minutes, text):
        self._list.append(Reminder(len(self._list) + 1, self._minute + minutes, who, text))
        return len(self._list)

    def cancel(self, id):
        for r in self._list:
            if r.id == id and r.due >= self._minute:
                r.due = -1
                return True
        return False

    def tick(self):
        sent = 0
        for r in self._list:
            if r.due == self._minute:
                print(r.who, r.text)
                sent += 1
        self._minute += 1
        return sent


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
