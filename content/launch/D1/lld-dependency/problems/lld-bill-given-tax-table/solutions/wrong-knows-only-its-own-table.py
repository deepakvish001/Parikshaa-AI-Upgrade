class TaxTable:
    def rate(self, category):
        raise NotImplementedError


class RateTable(TaxTable):
    def __init__(self):
        self._rates = {}

    def set_rate(self, category, percent):
        self._rates[category] = percent

    def rate(self, category):
        return self._rates.get(category, -1)


class BillCalculator:
    def __init__(self, table):
        self._table = table
        self._things = []

    def add(self, category, price):
        if not isinstance(self._table, RateTable) or self._table.rate(category) < 0:
            return False
        self._things.append((category, price))
        return True

    def tax(self):
        return sum(price * self._table.rate(category) // 100 for category, price in self._things)

    def total(self):
        return sum(price for _, price in self._things) + self.tax()


# ---- The program around your classes. ----
class HolidayTable(TaxTable):
    def __init__(self, table):
        self.table = table

    def rate(self, category):
        full = self.table.rate(category)
        return full if full < 0 else full // 2


def fresh():
    table = RateTable()
    return table, {"1": BillCalculator(table), "2": BillCalculator(HolidayTable(table))}


def main():
    table, bills = fresh()
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            table, bills = fresh()
        elif name == "rate":
            table.set_rate(a[0], int(a[1]))
        elif name == "add":
            print("yes" if bills[a[0]].add(a[1], int(a[2])) else "no")
        else:
            print(bills[a[0]].tax() if name == "tax" else bills[a[0]].total())


main()
