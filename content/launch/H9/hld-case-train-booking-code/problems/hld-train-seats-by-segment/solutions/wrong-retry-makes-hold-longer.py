class Train:
    def __init__(self, seats, stops, keep, age):
        self.keep, self.age = keep, age
        # parts[s][p] is the name that has part p (stop p to p + 1) of seat s + 1
        self.parts = [[None] * (stops - 1) for _ in range(seats)]
        self.tickets = {}   # name -> [seat index, a, b, end of the hold or None when paid]
        self.ends = []      # (end, name) in the order the holds were made
        self.first = 0      # the first entry of ends that is not cleared yet
        self.shown = {}     # (a, b) -> (when, number), read by count alone

    def clear(self, now):
        """Take away every hold that is over by now."""
        while self.first < len(self.ends) and self.ends[self.first][0] <= now:
            end, name = self.ends[self.first]
            self.first += 1
            if name in self.tickets and self.tickets[name][3] == end:
                self.release(name)

    def release(self, name):
        seat, a, b, _ = self.tickets.pop(name)
        for p in range(a, b):
            self.parts[seat][p] = None

    def is_free(self, seat, a, b):
        return all(owner is None for owner in self.parts[seat][a:b])

    def stretch(self, seat, a, b):
        row = self.parts[seat]
        while a > 0 and row[a - 1] is None:
            a -= 1
        while b < len(row) and row[b] is None:
            b += 1
        return b - a

    def hold(self, now, name, a, b):
        self.clear(now)
        if name in self.tickets:
            if self.tickets[name][3] is not None:
                self.tickets[name][3] = now + self.keep
                self.ends.append((now + self.keep, name))
            return self.tickets[name][0] + 1
        options = [(self.stretch(s, a, b), s) for s in range(len(self.parts)) if self.is_free(s, a, b)]
        if not options:
            return None
        seat = min(options)[1]
        for p in range(a, b):
            self.parts[seat][p] = name
        self.tickets[name] = [seat, a, b, now + self.keep]
        self.ends.append((now + self.keep, name))
        return seat + 1

    def pay(self, now, name):
        self.clear(now)
        if name not in self.tickets:
            return False
        self.tickets[name][3] = None
        return True

    def cancel(self, now, name):
        self.clear(now)
        if name not in self.tickets:
            return False
        self.release(name)
        return True

    def count(self, now, a, b):
        self.clear(now)
        when, number = self.shown.get((a, b), (None, 0))
        if when is None or now >= when + self.age:
            number = sum(self.is_free(s, a, b) for s in range(len(self.parts)))
            self.shown[(a, b)] = (now, number)
        return number


# ---- The program around your class. ----
def main():
    q = int(input())
    train = Train(*[int(v) for v in input().split()])
    for _ in range(q - 1):
        word, now, *rest = input().split()
        now = int(now)
        if word == "hold":
            seat = train.hold(now, rest[0], int(rest[1]), int(rest[2]))
            print(rest[0], "none" if seat is None else f"seat {seat}")
        elif word == "pay":
            print(rest[0], "paid" if train.pay(now, rest[0]) else "refund")
        elif word == "cancel":
            print(rest[0], "back" if train.cancel(now, rest[0]) else "nothing")
        else:
            a, b = int(rest[0]), int(rest[1])
            print(f"{a}-{b} free {train.count(now, a, b)}")


main()
