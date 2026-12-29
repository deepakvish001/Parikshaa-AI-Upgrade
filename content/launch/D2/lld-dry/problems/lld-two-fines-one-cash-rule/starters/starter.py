class CashRule:
    def payable(self, amount):
        raise NotImplementedError


class RoundUp(CashRule):
    def __init__(self, step):
        pass  # TODO

    def set_step(self, step):
        pass

    def payable(self, amount):
        return 0


class LateFee:
    """3 days free, then 2 rupees a day: used by the library and the mess."""

    def amount(self, days):
        return max(0, days - 3) * 2


class LibraryDesk:
    def __init__(self, cash):
        self._fee = LateFee()

    def set_rate(self, rate):
        pass

    def fine(self, days):
        amount = self._fee.amount(days)
        return (amount + 4) // 5 * 5


class MessDesk:
    def __init__(self, cash):
        self._fee = LateFee()

    def set_free_days(self, days):
        pass

    def fine(self, days):
        amount = self._fee.amount(days)
        return (amount + 4) // 5 * 5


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
