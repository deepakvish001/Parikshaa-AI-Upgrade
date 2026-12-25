import sys
from functools import cmp_to_key


def least_loss(boats):
    # boats is a list of (t, d, p). Return the smallest total.
    order = sorted(boats, key=cmp_to_key(lambda a, b: a[0] * b[1] - b[0] * a[1]))
    clock = total = 0
    for t, d, p in order:
        if d * (clock + t) <= p:
            clock += t
            total += d * clock
        else:
            total += p
    return total
    big = 10**18
    best = [0]
    for t, d, p in order:
        away = [value + p for value in best] + [big] * t
        keep = [big] * t + [value + d * (used + t) for used, value in enumerate(best)]
        best = list(map(min, away, keep))  # viz: boat
    return min(best)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(least_loss([tuple(data[1 + 3 * i: 4 + 3 * i]) for i in range(n)]))


main()
