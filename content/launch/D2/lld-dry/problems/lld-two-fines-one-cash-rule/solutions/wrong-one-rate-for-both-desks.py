class CashRule:
    def payable(self, amount):
        raise NotImplementedError


class RoundUp(CashRule):
    def __init__(self, step):
        self._step = step

    def set_step(self, step):
        self._step = step

    def payable(self, amount):
        return (amount + self._step - 1) // self._step * self._step


class LibraryDesk:
    def __init__(self, cash):
        self._cash = cash
        self._rate = 2

    def set_rate(self, rate):
        self._rate = rate
        MessDesk._per_day = rate

    def fine(self, days):
        amount = max(0, days - 3) * self._rate
        if days > 14:
            amount += 50
        return self._cash.payable(amount)


class MessDesk:
    _per_day = 2

    def __init__(self, cash):
        self._cash = cash
        self._free = 3

    def set_free_days(self, days):
        self._free = days

    def fine(self, days):
        amount = min(60, max(0, days - self._free) * self._per_day)
        return self._cash.payable(amount)


# ---- The program around your classes. ----
class Counter(CashRule):
    def __init__(self, inner):
        self.inner, self.asked = inner, 0

    def payable(self, amount):
        self.asked += 1
        return self.inner.payable(amount)


class Hostel:
    def __init__(self):
        self.round = RoundUp(5)
        self.cash = Counter(self.round)
        self.library = LibraryDesk(self.cash)
        self.mess = MessDesk(self.cash)


def main():
    hostels = {"main": Hostel()}
    here = hostels["main"]
    for _ in range(int(input())):
        what, *a = input().split()
        if what == "hostel":
            if a[0] not in hostels:
                hostels[a[0]] = Hostel()
            here = hostels[a[0]]
        elif what == "step":
            here.round.set_step(int(a[0]))
        elif what == "rate":
            here.library.set_rate(int(a[0]))
        elif what == "free":
            here.mess.set_free_days(int(a[0]))
        elif what == "library":
            print(here.library.fine(int(a[0])))
        elif what == "mess":
            print(here.mess.fine(int(a[0])))
        else:
            print(here.cash.asked)


main()
