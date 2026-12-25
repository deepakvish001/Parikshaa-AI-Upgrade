import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    discs = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(data[0])]
    best = 0.0
    for t in {y + s * r for y, r in discs for s in (-1, 0, 1)}:
        best = max(best, sum(2 * max(0, r * r - (t - y) * (t - y)) ** 0.5 for y, r in discs))
    print("%.9f" % best)


main()
