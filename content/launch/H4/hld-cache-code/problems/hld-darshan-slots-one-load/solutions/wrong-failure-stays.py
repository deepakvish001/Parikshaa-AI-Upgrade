class SlotDesk:
    def __init__(self, start, keep):
        self.start, self.keep = start, keep
        self.waiting = {}  # load: (its day, its callers)
        self.open = {}  # day: the load that new callers may join
        self.kept = {}  # day: (slots, the second it ends)

    def ask(self, now, caller, day):
        if day in self.kept:
            slots, end = self.kept[day]
            if now < end:
                return slots
        if day not in self.open:
            load = self.start(day)
            self.open[day] = load
            self.waiting[load] = (day, [])
        self.waiting[self.open[day]][1].append(caller)
        return None

    def loaded(self, now, load, slots):
        day, callers = self.waiting.pop(load)
        if self.open.get(day) == load:
            if slots is None:
                self.waiting[load] = (day, [])
                return callers
            del self.open[day]
            self.kept[day] = (slots, now + self.keep)
        return callers

    def booked(self, now, day):
        self.open.pop(day, None)
        self.kept.pop(day, None)


# ---- The program around your class. ----
def main():
    q = int(input())
    keep = int(input())
    replied = [None]  # replied[n]: has load n a reply?

    def start(day):
        replied.append(False)
        print("load", len(replied) - 1, day)
        return len(replied) - 1

    desk = SlotDesk(start, keep)
    for _ in range(q - 1):
        kind, now, *rest = input().split()
        if kind == "ask":
            slots = desk.ask(int(now), rest[0], rest[1])
            print(rest[0], "waits" if slots is None else slots)
        elif kind == "booked":
            desk.booked(int(now), rest[0])
        elif int(rest[0]) < len(replied) and not replied[int(rest[0])]:
            replied[int(rest[0])] = True
            slots = int(rest[1]) if kind == "answer" else None
            for caller in desk.loaded(int(now), int(rest[0]), slots) or []:
                print(caller, "sorry" if slots is None else slots)


main()
