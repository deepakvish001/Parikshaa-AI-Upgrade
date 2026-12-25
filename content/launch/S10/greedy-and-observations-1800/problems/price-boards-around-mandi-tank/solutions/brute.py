import sys


def main():
    v = list(map(int, sys.stdin.read().split()))
    n = v[0]
    box = [(v[1 + 2 * i], v[2 + 2 * i]) for i in range(n)]
    best = 10**18
    for first in range(box[0][0], box[0][1] + 1):
        row = {first: 0}
        for lo, hi in box[1:]:
            row = {p: min(c + abs(p - q) for q, c in row.items()) for p in range(lo, hi + 1)}
        best = min(best, min(c + abs(p - first) for p, c in row.items()))
    print(best)


main()
