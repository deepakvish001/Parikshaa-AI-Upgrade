class GroupDesk:
    def __init__(self, seats, cashier):
        self._seats = seats  # name -> holder
        self._cashier = cashier

    def book(self, person, wanted):
        mine = sorted(set(wanted))
        if any(s not in self._seats for s in mine):
            return "unknown"
        if any(self._seats[s] for s in mine):
            return "taken"
        if not self._cashier.take(person, len(mine)):
            return "unpaid"
        for s in mine:
            self._seats[s] = person
        return "ok"


class Till:
    def __init__(self):
        self.poor, self.broken = set(), set()

    def take(self, person, seats):
        if person in self.broken:
            raise RuntimeError("the card machine is broken")
        return person not in self.poor


def main():
    till = Till()
    seats = {}
    desk = GroupDesk(seats, till)
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "hall":
            seats = {s: "" for s in a}
            desk = GroupDesk(seats, till)
        elif name == "poor":
            till.poor.add(a[0])
        elif name == "broken":
            till.broken.add(a[0])
        elif name == "show":
            print(" ".join(p or "-" for p in seats.values()))
        elif name == "book":
            try:
                print(desk.book(a[0], a[1:]))
            except RuntimeError:
                print("error")
        else:
            groups = [g.split() for g in " ".join(a).split("/")]
            own = GroupDesk({s: "" for g in groups for s in g}, till)
            ok = sum(own.book(f"guest-{i}", g) == "ok" for i, g in enumerate(groups))
            print("ok", ok, "taken", len(groups) - ok, "whole yes paying", ok)


main()
