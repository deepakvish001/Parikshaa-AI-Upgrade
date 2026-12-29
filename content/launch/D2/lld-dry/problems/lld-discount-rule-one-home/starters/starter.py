class DiscountRule:
    def amount_off(self, goods):
        raise NotImplementedError


class BulkRule(DiscountRule):
    def __init__(self, least, percent):
        pass  # TODO

    def amount_off(self, goods):
        return 0


class Shop:
    def __init__(self, rule):
        self._cart = []  # lines: (item, rupees)
        self._bills = []  # each bill: [lines, paid]

    def change_rule(self, rule):
        pass  # the rule is still written into the methods below

    def add(self, item, cost, pieces):
        self._cart.append((item, cost * pieces))

    def cart_total(self):
        goods = sum(rupees for _, rupees in self._cart)
        if goods >= 500:
            goods -= goods * 10 // 100
        return goods

    def checkout(self):
        if not self._cart:
            return 0
        goods = sum(rupees for _, rupees in self._cart)
        if goods >= 500:
            goods -= goods * 10 // 100
        self._bills.append([self._cart, goods])
        self._cart = []
        return len(self._bills)

    def paid(self, number):
        return self._bills[number - 1][1] if number <= len(self._bills) else 0

    def refund(self, number, item):
        if number > len(self._bills):
            return 0
        lines, paid = self._bills[number - 1]
        rest = [line for line in lines if line[0] != item]
        if len(rest) == len(lines):
            return 0
        left = sum(rupees for _, rupees in rest)
        if left >= 500:
            left -= left * 10 // 100
        back = max(0, paid - left)
        self._bills[number - 1] = [rest, paid - back]
        return back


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
