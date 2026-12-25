import sys


def main():
    from itertools import combinations
    data = list(map(int, sys.stdin.read().split()))
    n, p, m = data[:3]
    ends = []
    for i in range(n):
        t, d = data[3 + 2 * i], data[4 + 2 * i]
        row, at = [], 0
        for j in range(m):
            at += t + j * d
            row.append(at)
        ends.append(row)
    best = None
    for group in combinations(range(n), p):
        every = sorted(x for i in group for x in ends[i])
        if best is None or every[m - 1] < best:
            best = every[m - 1]
    print(best)


main()
