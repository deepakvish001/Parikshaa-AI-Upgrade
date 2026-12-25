import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    c, a = data[1], data[2:]
    best = None
    for L in range(1, max(a) + 1):
        cost = 0
        for x in a:
            pieces = (x + L - 1) // L
            cost += pieces * L - x + pieces * c
        if best is None or cost < best:
            best, length = cost, L
    print(best, length)


main()
