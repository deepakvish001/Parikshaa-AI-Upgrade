import sys


def cheapest_stock(m, k, C, a):
    def alone(x):
        spent, cheap, done = 0, None, 0
        while True:
            now = spent + done * C + (x + k - 1) // k
            cheap = now if cheap is None else min(cheap, now)
            if x == 0:
                return cheap
            spent += (x % m + k - 1) // k
            x //= m
            done += 1

    return sum(alone(x) for x in a)
    left = list(a)
    paid = 0
    best = None
    orders = 0
    while True:
        total = paid + orders * C + sum((x + k - 1) // k for x in left)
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
