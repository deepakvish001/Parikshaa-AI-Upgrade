class Till:
    def charge(self, who, amount):
        raise NotImplementedError


class Cinema:
    def __init__(self, till, hold_for):
        pass  # TODO

    def add_show(self, show):
        return False

    def add_seats(self, show, kind, price, count):
        return 0

    def hold(self, show, who, seats, now):
        return 0

    def pay(self, number, now):
        return ""

    def release(self, number, now):
        return False

    def free(self, show, kind, now):
        return []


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
