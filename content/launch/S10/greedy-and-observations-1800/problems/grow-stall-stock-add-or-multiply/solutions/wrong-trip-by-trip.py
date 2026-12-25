import sys


def cheapest_stock(m, k, C, a):
    left = list(a)
    paid = 0
    best = None
    orders = 0
    while True:
        total = paid + orders * C
        for x in left:
            while x > 0:
                x -= k
                total += 1
        if best is None or total < best:
            best = total  # viz: better
        if max(left) == 0:
            return best
        paid += sum((x % m + k - 1) // k for x in left)  # viz: peel
        left = [x // m for x in left]
        orders += 1


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(cheapest_stock(d[1], d[2], d[3], d[4:]))


main()
