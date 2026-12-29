class Clock:
    def now(self):
        raise NotImplementedError


class ParkingTicket:
    def __init__(self, clock):
        ParkingTicket._clock = clock
        self._entered = clock.now()
        self._paid = 0
        self._paid_at = None
        self._out = False

    def fee(self):
        return self._due(self._clock.now())

    def pay(self):
        now = self._clock.now()
        due = self._due(now)
        if due > 0:
            self._paid += due
            self._paid_at = now
        return due

    def leave(self):
        if self._out or self.fee() > 0:
            return False
        self._out = True
        return True

    def _due(self, now):
        if self._out or (self._paid_at is not None and now - self._paid_at <= 10):
            return 0
        return self._price(now - self._entered) - self._paid

    def _price(self, minutes):
        if minutes <= 15:
            return 0
        days, rest = divmod(minutes, 1440)
        return days * 150 + min(150, (rest + 59) // 60 * 20)


# ---- The program around your classes. ----
class HandClock(Clock):
    def __init__(self):
        self.time = 0

    def now(self):
        return self.time


def main():
    clocks = {"gate": HandClock(), "tower": HandClock()}
    tickets = []
    for _ in range(int(input())):
        name, x, *rest = input().split()
        if name == "tick":
            clocks[x].time += int(rest[0])
        elif name == "enter":
            tickets.append(ParkingTicket(clocks[x]))
        else:
            t = tickets[int(x) - 1]
            if name == "leave":
                print("yes" if t.leave() else "no")
            else:
                print(t.fee() if name == "fee" else t.pay())


main()
