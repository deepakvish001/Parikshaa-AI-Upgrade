import sys


def min_cost(t, colour, cost):
    # Return the smallest cost for exactly t blocks, or -1.
    m = len(cost[0])
    none = 10**9
    best = [[none] * m for _ in range(t + 1)]
    for i in range(len(colour)):
        after = [[none] * m for _ in range(t + 1)]
        for g in range(1, t + 1):
            row = best[g - 1]
            top = min(row)
            where = row.index(top)
            second = min(row[:where] + row[where + 1:], default=none)
            for c in range(m):
                if colour[i] and colour[i] != c + 1:
                    continue
                price = 0 if colour[i] else cost[i][c]
                fresh = second if c == where else top
                if i == 0:
                    fresh = 0 if g == 1 else none
                value = min(best[g][c], fresh) + price
                after[g][c] = min(value, none)
        for row in after:
            low = min(row)
            keep = row.index(low)
            row[:] = [low if c == keep else none for c in range(m)]
        best = after
    answer = min(best[t])
    return -1 if answer >= none else answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, t = data[0], data[1], data[2]
    colour = data[3:3 + n]
    cost = [data[3 + n + i * m:3 + n + (i + 1) * m] for i in range(n)]
    print(min_cost(t, colour, cost))


main()
