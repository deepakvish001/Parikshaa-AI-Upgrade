import sys


def best_earning(river, station, f):
    total, here = 0, None
    for x, y in zip(river, station):
        now = 0 if x >= y else 1
        if here is not None and now != here:
            total -= f
        here = now
        total += max(x, y)
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, f = data[:2]
    print(best_earning(data[2:2 + n], data[2 + n:], f))


main()
