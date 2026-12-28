import sys


def worst_bill(cost, lo, hi):
    """The number of zeros is one of lo..hi; the smallest worst bill to find it."""
    if lo == hi:
        return 0
    return min(price(cost, lo, hi, i) for i in range(lo, hi))


def price(cost, lo, hi, i):
    damaged = worst_bill(cost, lo, i)
    fine = worst_bill(cost, i + 1, hi)
    return cost[i] + (damaged if damaged > fine else fine)


def cheapest_search(cost):
    n = len(cost)
    bill = None
    first = None
    for i in range(n):
        p = price(cost, 0, n, i)
        if bill is None or p < bill:
            bill, first = p, i
    return bill, first


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n = data[at]
        print(*cheapest_search(data[at + 1:at + 1 + n]))
        at += 1 + n


main()
