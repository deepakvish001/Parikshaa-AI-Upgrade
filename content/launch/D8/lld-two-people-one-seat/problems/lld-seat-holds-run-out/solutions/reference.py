class HoldDesk:
    def __init__(self, seats, clock, minutes):
        self._seats = {s: ["", 0, False] for s in seats}  # holder, end, sold
        self._clock = clock
        self._minutes = minutes

    def _runs_for(self, seat, person, now):
        s = self._seats.get(seat)
        return s is not None and not s[2] and s[0] == person and now < s[1]

    def _is_free(self, s, now):
        return not s[2] and (s[0] == "" or now >= s[1])

    def hold(self, seat, person):
        now = self._clock.now()
        if self._runs_for(seat, person, now):
            return True
        if seat not in self._seats or not self._is_free(self._seats[seat], now):
            return False
        self._seats[seat] = [person, now + self._minutes, False]
        return True

    def pay(self, seat, person):
        if not self._runs_for(seat, person, self._clock.now()):
            return False
        self._seats[seat][2] = True
        return True

    def release(self, seat, person):
        if not self._runs_for(seat, person, self._clock.now()):
            return False
        self._seats[seat][0] = ""
        return True

    def state(self, seat):
        if seat not in self._seats:
            return "unknown"
        s = self._seats[seat]
        return "sold" if s[2] else "free" if self._is_free(s, self._clock.now()) else "held"

    def free_count(self):
        now = self._clock.now()
        return sum(self._is_free(s, now) for s in self._seats.values())


class HandClock:
    def __init__(self):
        self.minute = 0

    def now(self):
        return self.minute


def main():
    clock = HandClock()
    desk, last, races = HoldDesk(["a1"], clock, 5), "nobody", 0
    for _ in range(int(input())):
        name, *a = input().split()
        a = [last if x == "last" else x for x in a]
        if name == "desk":
            desk = HoldDesk(a[1:], clock, int(a[0]))
        elif name == "at":
            clock.minute = int(a[0])
        elif name == "state":
            print(desk.state(a[0]))
        elif name == "count":
            print(desk.free_count())
        elif name == "race":
            races += 1
            paid = desk.pay(a[0], a[1])
            held = 0
            for i in range(int(a[2])):
                if desk.hold(a[0], f"guest-{races}-{i}"):
                    held += 1
                    last = f"guest-{races}-{i}"
            print("paid", "yes" if paid else "no", "held", held)
        else:
            call = {"hold": desk.hold, "pay": desk.pay, "release": desk.release}[name]
            print("yes" if call(a[0], a[1]) else "no")


main()
