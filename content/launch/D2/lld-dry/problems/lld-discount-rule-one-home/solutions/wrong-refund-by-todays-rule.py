class DiscountRule:
    def amount_off(self, goods):
        raise NotImplementedError


class BulkRule(DiscountRule):
    def __init__(self, least, percent):
        self._least, self._percent = least, percent

    def amount_off(self, goods):
        return goods * self._percent // 100 if goods >= self._least else 0


def price(lines, rule):
    goods = sum(rupees for _, rupees in lines)
    return goods - rule.amount_off(goods)


class Bill:
    def __init__(self, lines, rule):
        self._lines, self._rule = lines, rule
        self.paid = price(lines, rule)

    def refund(self, item):
        rest = [line for line in self._lines if line[0] != item]
        if len(rest) == len(self._lines):
            return 0
        back = max(0, self.paid - price(rest, self._rule))
        self._lines = rest
        self.paid -= back
        return back


class Shop:
    def __init__(self, rule):
        self._rule = rule
        self._cart = []
        self._bills = []

    def change_rule(self, rule):
        self._rule = rule
        for bill in self._bills:
            bill._rule = rule

    def add(self, item, cost, pieces):
        self._cart.append((item, cost * pieces))

    def cart_total(self):
        return price(self._cart, self._rule)

    def checkout(self):
        if not self._cart:
            return 0
        self._bills.append(Bill(self._cart, self._rule))
        self._cart = []
        return len(self._bills)

    def paid(self, number):
        return self._bills[number - 1].paid if number <= len(self._bills) else 0

    def refund(self, number, item):
        return self._bills[number - 1].refund(item) if number <= len(self._bills) else 0


# ---- The program around your classes. ----
class FlatRule(DiscountRule):
    def __init__(self, amount):
        self.amount = amount

    def amount_off(self, goods):
        return min(self.amount, goods)


def main():
    shop = Shop(BulkRule(500, 10))
    for _ in range(int(input())):
        what, *a = input().split()
        if what == "bulk":
            shop.change_rule(BulkRule(int(a[0]), int(a[1])))
        elif what == "flat":
            shop.change_rule(FlatRule(int(a[0])))
        elif what == "add":
            shop.add(a[0], int(a[1]), int(a[2]))
        elif what == "cart":
            print(shop.cart_total())
        elif what == "checkout":
            print(shop.checkout())
        elif what == "paid":
            print(shop.paid(int(a[0])))
        else:
            print(shop.refund(int(a[0]), a[1]))


main()
