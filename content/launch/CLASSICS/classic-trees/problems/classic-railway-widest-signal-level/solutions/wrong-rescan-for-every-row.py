import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    left, right = [0] + d[1::2], [0] + d[2::2]
    slot, row = [0] * (n + 1), [0] * (n + 1)
    order = [1]
    for x in order:
        for side, c in enumerate((left[x], right[x])):
            if c:
                slot[c] = 2 * slot[x] + side
                row[c] = row[x] + 1
                order.append(c)
    best = 0
    for r in range(row[order[-1]] + 1):
        here = [slot[x] for x in range(1, n + 1) if row[x] == r]
        best = max(best, max(here) - min(here) + 1)
    print(best)


main()
