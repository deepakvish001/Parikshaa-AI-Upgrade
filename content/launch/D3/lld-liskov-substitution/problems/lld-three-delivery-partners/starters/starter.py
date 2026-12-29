class Partner:
    def quote(self, grams, km):
        raise NotImplementedError

    def book(self, id, grams, km):
        raise NotImplementedError

    def cancel(self, id):
        raise NotImplementedError

    def due(self):
        raise NotImplementedError


class CyclePartner(Partner):
    def __init__(self):
        self._open = {}

    def quote(self, grams, km):
        if grams > 5000:
            raise ValueError("too heavy for a cycle")
        return 10 + 2 * km

    def book(self, id, grams, km):
        if id in self._open:
            return False
        self._open[id] = self.quote(grams, km)
        return True

    def cancel(self, id):
        return self._open.pop(id, None) is not None

    def due(self):
        return sum(self._open.values())


class VanPartner(Partner):
    def __init__(self):
        self._prices = {}
        self._due = 0

    def quote(self, grams, km):
        if grams < 2000:
            raise ValueError("too light for a van")
        return 60 + km + 4 * ((grams + 999) // 1000)

    def book(self, id, grams, km):
        self._prices[id] = self.quote(grams, km)
        self._due += self._prices[id]
        return True

    def cancel(self, id):
        if id not in self._prices:
            return False
        self._due -= self._prices.pop(id)
        return True

    def due(self):
        return self._due


class DronePartner(Partner):
    def __init__(self):
        self._prices = {}
        self._paise = 0

    def quote(self, grams, km):
        return 2550 + grams if km <= 20 else 0

    def book(self, id, grams, km):
        if id in self._prices or km > 20:
            return False
        self._prices[id] = self.quote(grams, km)
        self._paise += self._prices[id]
        return True

    def cancel(self, id):
        if id not in self._prices:
            return False
        self._paise -= self._prices.pop(id) // 2
        return True

    def due(self):
        return self._paise


class Dispatcher:
    def add_partner(self, name, partner):
        pass  # TODO

    def send(self, id, grams, km):
        return "-"

    def cancel(self, id):
        return False

    def total(self):
        return 0


# ---- The program around your classes. ----
class Walker(Partner):
    def __init__(self):
        self.jobs = []

    def quote(self, grams, km):
        return 6 * km + 4 * ((grams + 999) // 1000)

    def book(self, id, grams, km):
        if any(i == id for i, _ in self.jobs):
            return False
        self.jobs.append((id, self.quote(grams, km)))
        return True

    def cancel(self, id):
        before = len(self.jobs)
        self.jobs = [j for j in self.jobs if j[0] != id]
        return len(self.jobs) < before

    def due(self):
        return sum(price for _, price in self.jobs)


def test(p):
    try:
        before = p.due()
        for grams, km in [(1, 1), (1999, 20), (5000, 7), (5001, 21), (20000, 60)]:
            price = p.quote(grams, km)
            if price < 1:
                return "price"
            if not p.book("#1", grams, km):
                return "refused"
            if p.due() != before + price:
                return "money"
            if p.book("#1", grams, km):
                return "twice"
            if not p.cancel("#1"):
                return "refused"
            if p.due() != before:
                return "money"
            if p.cancel("#1"):
                return "twice"
        return "ok"
    except ValueError:
        return "refused"


def quote(p, grams, km):
    try:
        return p.quote(grams, km)
    except ValueError:
        return "refused"


def main():
    kinds = {"cycle": CyclePartner, "van": VanPartner, "drone": DronePartner, "walk": Walker}
    partners, office = {}, Dispatcher()
    for _ in range(int(input())):
        what, *a = input().split()
        if what == "partner":
            partners[a[0]] = kinds[a[1]]()
            office.add_partner(a[0], partners[a[0]])
        elif what == "test":
            print(test(partners[a[0]]))
        elif what == "quote":
            print(quote(partners[a[0]], int(a[1]), int(a[2])))
        elif what == "due":
            print(partners[a[0]].due())
        elif what == "send":
            print(office.send(a[0], int(a[1]), int(a[2])))
        elif what == "cancel":
            print("yes" if office.cancel(a[0]) else "no")
        else:
            print(office.total())


main()
