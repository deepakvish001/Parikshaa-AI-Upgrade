class Rates:
    def rate_on(self, currency, day):
        raise NotImplementedError


class RateTable(Rates):
    def set_rate(self, currency, day, rate):
        pass  # TODO: new, the rates from a day on

    def rate_on(self, currency, day):
        return 1


class ExpenseBook:
    """Today: every expense is in rupees, and nothing is ever corrected."""

    def __init__(self, people, rates):
        self.people = people
        self.rates = rates  # new: not used yet
        self.balance = {}
        for person in people:
            self.balance[person] = 0
        self.ids = set()

    def add(self, id, day, payer, amount, currency, sharers):
        if id in self.ids:
            return False
        self.ids.add(id)
        self.balance[payer] += amount
        share = amount // len(sharers)
        extra = amount % len(sharers)
        for i, person in enumerate(sharers):
            self.balance[person] -= share
            if i < extra:
                self.balance[person] -= 1
        return True

    def balances(self, day):
        return [self.balance[person] for person in self.people]

    def edit(self, id, day, amount, sharers):
        return False  # new

    def remove(self, id):
        return False  # new

    def history(self, id):
        return []  # new


# ---- The program around your classes. ----
class FeeRates(Rates):
    def __init__(self, inner):
        self.inner = inner

    def rate_on(self, currency, day):
        rate = self.inner.rate_on(currency, day)
        return rate if rate == 0 or currency == "inr" else rate + 1


def main():
    table = book = None
    for _ in range(int(input())):
        name, *a = input().split()
        names = []
        if name == "book":
            table = RateTable()
            book = ExpenseBook(a[2:], table if a[0] == "plain" else FeeRates(table))
        elif name == "rate":
            table.set_rate(a[0], int(a[1]), int(a[2]))
        elif name == "balances":
            print(*book.balances(int(a[0])))
        elif name == "history":
            print(" ".join(map(str, book.history(a[0]))) or "-")
        else:
            if name == "add":
                names = a[6:]
                done = book.add(a[0], int(a[1]), a[2], int(a[3]), a[4], names)
            elif name == "edit":
                names = a[4:]
                done = book.edit(a[0], int(a[1]), int(a[2]), names)
            else:
                done = book.remove(a[0])
            names.reverse()
            print("yes" if done else "no")


main()
