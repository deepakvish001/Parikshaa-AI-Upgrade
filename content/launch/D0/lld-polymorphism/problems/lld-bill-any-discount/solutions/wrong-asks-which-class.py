class Discount:
    def amount_off(self, total):
        raise NotImplementedError


class FlatOff(Discount):
    def __init__(self, amount, least):
        self.amount, self.least = amount, least

    def amount_off(self, total):
        return self.amount if total >= self.least else 0


class PercentOff(Discount):
    def __init__(self, percent, cap):
        self.percent, self.cap = percent, cap

    def amount_off(self, total):
        return min(self.cap, total * self.percent // 100)


class Bill:
    def __init__(self):
        self._total = 0
        self._discounts = []

    def add_item(self, price, quantity):
        self._total += price * quantity

    def add_discount(self, discount):
        self._discounts.append(discount)

    def total(self):
        return self._total

    def payable(self):
        off = sum(d.amount_off(self._total) for d in self._discounts if isinstance(d, (FlatOff, PercentOff)))
        return max(0, self._total - off)


# ---- The program around your classes. ----
class RoundDown(Discount):
    def __init__(self, step):
        self.step = step

    def amount_off(self, total):
        return total % self.step


def main():
    bill = Bill()
    for _ in range(int(input())):
        name, *rest = input().split()
        a = [int(x) for x in rest]
        if name == "new":
            bill = Bill()
        elif name == "item":
            bill.add_item(a[0], a[1])
        elif name == "flat":
            bill.add_discount(FlatOff(a[0], a[1]))
        elif name == "percent":
            bill.add_discount(PercentOff(a[0], a[1]))
        elif name == "round":
            bill.add_discount(RoundDown(a[0]))
        else:
            print(bill.total() if name == "total" else bill.payable())


main()
