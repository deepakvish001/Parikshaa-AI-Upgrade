import sys


def charge_after_laps(n, c, e, k, a):
    # Return the charge after k laps.
    low, high, first = 0, c, e
    total = 0
    for i, v in enumerate(a):
        low = min(c, max(0, low + v))
        high = min(c, max(0, high + v))
        first = min(c, max(0, first + v))  # viz: stretch
        total += v
    return min(c, max(0, first + (k - 1) * total))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c, e, k = data[:4]
    print(charge_after_laps(n, c, e, k, data[4:]))


main()
