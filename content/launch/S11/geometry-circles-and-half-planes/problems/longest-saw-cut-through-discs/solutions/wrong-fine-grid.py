import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    discs = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(data[0])]
    low = min(y - r for y, r in discs)
    high = max(y + r for y, r in discs)
    best = 0.0
    for k in range((high - low) * 10000 + 1):
        t = low + k / 10000
        best = max(best, sum(2 * max(0, r * r - (t - y) * (t - y)) ** 0.5 for y, r in discs))
    print("%.9f" % best)


main()
