import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, wx, wy = d[:3]
    v = [(x - wx, y - wy) for x, y in zip(d[3::2], d[4::2])]
    best = 0
    for a, b in v:
        best = max(best, sum(1 for c, e in v if a * e == b * c or a * c + b * e == 0))
    print(best)


main()
