class Till:
    def charge(self, who, amount):
        raise NotImplementedError


class Hold:
    def __init__(self, show, who, seats, until):
        self.show, self.who, self.seats = show, who, seats
        self._until = until
        self.state = "open"

    def is_open(self, now):
        return self.state == "open" and now < self._until

    def blocks(self, now):
        return self.state == "paid" or self.is_open(now)

    def amount(self):
        return sum(self.show.price(n) for n in self.seats)


class Show:
    def __init__(self):
        self._seats = []  # (kind, price)
        self._holds = {}  # seat number -> the last hold on it

    def add(self, kind, price, count):
        if any(k == kind for k, _ in self._seats):
            return 0
        first = len(self._seats) + 1
        self._seats += [(kind, price)] * count
        return first

    def price(self, n):
        return self._seats[n - 1][1]

    def is_free(self, n, now):
        if not 1 <= n <= len(self._seats):
            return False
        return n not in self._holds or not self._holds[n].blocks(now)

    def take(self, n, hold):
        self._holds[n] = hold

    def free(self, kind, now):
        return [n for n, (k, _) in enumerate(self._seats, 1) if k == kind and self.is_free(n, now)]


class Cinema:
    def __init__(self, till, hold_for):
        self._till, self._hold_for = till, hold_for
        self._shows = {}
        self._holds = []

    def add_show(self, show):
        if show in self._shows:
            return False
        self._shows[show] = Show()
        return True

    def add_seats(self, show, kind, price, count):
        return self._shows[show].add(kind, price, count) if show in self._shows else 0

    def hold(self, show, who, seats, now):
        place = self._shows.get(show)
        if place is None:
            return 0
        hold = Hold(place, who, list(seats), now + self._hold_for)
        for n in seats:
            if not place.is_free(n, now):
                return 0
            place.take(n, hold)
        self._holds.append(hold)
        return len(self._holds)

    def _find(self, number):
        return self._holds[number - 1] if 1 <= number <= len(self._holds) else None

    def pay(self, number, now):
        hold = self._find(number)
        if hold is None:
            return "unknown"
        if hold.state == "paid":
            return "paid"
        if not hold.is_open(now):
            return "over"
        if not self._till.charge(hold.who, hold.amount()):
            return "declined"
        hold.state = "paid"
        return "ok"

    def release(self, number, now):
        hold = self._find(number)
        if hold is None or not hold.is_open(now):
            return False
        hold.state = "released"
        return True

    def free(self, show, kind, now):
        return self._shows[show].free(kind, now) if show in self._shows else []


# ---- The program around your classes. ----
class Wallets(Till):
    def __init__(self):
        self.money = {}

    def charge(self, who, amount):
        ok = self.money.get(who, 0) >= amount
        if ok:
            self.money[who] -= amount
        print("till", who, amount, "yes" if ok else "no")
        return ok


def main():
    till = cinema = None
    seats = []
    for _ in range(int(input())):
        name, *w = input().split()
        if name == "new":
            till = Wallets()
            cinema = Cinema(till, int(w[0]))
        elif name == "wallet":
            till.money[w[0]] = till.money.get(w[0], 0) + int(w[1])
        elif name == "show":
            print("yes" if cinema.add_show(w[0]) else "no")
        elif name == "seats":
            print(cinema.add_seats(w[0], w[1], int(w[2]), int(w[3])))
        elif name == "hold":
            seats[:] = map(int, w[4:])
            print(cinema.hold(w[0], w[1], seats, int(w[2])))
        elif name == "pay":
            print(cinema.pay(int(w[0]), int(w[1])))
        elif name == "release":
            print("yes" if cinema.release(int(w[0]), int(w[1])) else "no")
        else:
            print(" ".join(map(str, cinema.free(w[0], w[1], int(w[2])))) or "-")


main()
