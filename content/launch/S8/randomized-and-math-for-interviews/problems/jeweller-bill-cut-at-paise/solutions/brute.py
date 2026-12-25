import sys


def main():
    from decimal import Decimal, getcontext, ROUND_DOWN
    getcontext().prec = 5000
    weight, rate = sys.stdin.read().split()
    bill = (Decimal(weight) * Decimal(rate)).quantize(Decimal("0.01"), rounding=ROUND_DOWN)
    print(format(bill, "f"))


main()
