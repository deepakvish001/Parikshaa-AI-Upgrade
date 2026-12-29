class Discount:
    def amount_off(self, total):
        raise NotImplementedError


class FlatOff(Discount):
    def __init__(self, amount, least):
        pass  # TODO

    def amount_off(self, total):
        return 0


class PercentOff(Discount):
    def __init__(self, percent, cap):
        pass  # TODO

    def amount_off(self, total):
        return 0


class Bill:
    def add_item(self, price, quantity):
        pass  # TODO

    def add_discount(self, discount):
        pass

    def total(self):
        return 0

    def payable(self):
        return 0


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
