import sys


def cheapest_pens(n, a, m, b, s):
    best = n * a
    for packs in (n // m, (n + m - 1) // m):
        packs = min(packs, s)
        cost = packs * b + max(0, n - packs * m) * a  # viz: try
        best = min(best, cost)
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for i in range(data[0]):
        print(cheapest_pens(*data[1 + 5 * i: 6 + 5 * i]))


main()
