class Rates:
    def rate_on(self, currency, day):
        raise NotImplementedError


class RateTable(Rates):
    def __init__(self):
        self._rates = {}  # currency -> {first day: rate}

    def set_rate(self, currency, day, rate):
        self._rates.setdefault(currency, {})[day] = rate

    def rate_on(self, currency, day):
        if currency == "inr":
            return 1
        rates = self._rates.get(currency, {})
        first = max((d for d in rates if d <= day), default=None)
        return 0 if first is None else rates[first]


class Expense:
    def __init__(self, day, payer, amount, currency, sharers):
        self.payer, self.currency = payer, currency
        self.amounts = []
        self.removed = False
        self.change(day, amount, sharers)

    def change(self, day, amount, sharers):
        self.day = day
        self.amounts.append(amount)
        self.sharers = list(sharers)

    def remove(self):
        self.removed = True
        self.amounts.append(0)

    def split(self, rate, balance):
        value = self.amounts[-1] * rate
        share, extra = divmod(value, len(self.sharers))
        balance[self.payer] += value
        for i, person in enumerate(self.sharers):
            balance[person] -= share + (i < extra)


class ExpenseBook:
    def __init__(self, people, rates):
        self._people = list(people)
        self._rates = rates
        self._expenses = {}

    def _open(self, id):
        expense = self._expenses.get(id)
        return None if expense is None or expense.removed else expense

    def add(self, id, day, payer, amount, currency, sharers):
        if id in self._expenses or self._rates.rate_on(currency, day) == 0:
            return False
        self._expenses[id] = Expense(day, payer, amount, currency, sharers)
        return True

    def edit(self, id, day, amount, sharers):
        expense = self._open(id)
        if expense is None or self._rates.rate_on(expense.currency, day) == 0:
            return False
        expense.change(day, amount, sharers)
        return True

    def remove(self, id):
        expense = self._open(id)
        if expense is None:
            return False
        expense.remove()
        return True

    def balances(self, day):
        balance = dict.fromkeys(self._people, 0)
        for e in self._expenses.values():
            if not e.removed and e.day <= day:
                if not hasattr(e, "rate"):
                    e.rate = self._rates.rate_on(e.currency, e.day)
                e.split(e.rate, balance)
        return [balance[person] for person in self._people]

    def history(self, id):
        return list(self._expenses[id].amounts) if id in self._expenses else []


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
