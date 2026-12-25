import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, r = data[0], data[1]
    days = [(data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]) for i in range(n)]
    best, at = None, 0
    for x in range(max(d for d, _, _ in days) + 1):
        cost = r * x * x
        for d, s, w in days:
            cost += s * (d - x) if d > x else w * (x - d)
        if best is None or cost < best:
            best, at = cost, x
    print(at, best)


main()
