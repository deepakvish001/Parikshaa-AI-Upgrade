import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    a, g = data[1 : n + 1], data[n + 1 : 2 * n + 1]
    values = range(min(a), max(a) + 1)
    best = 10**18
    for start in values:
        table = {start: abs(start - a[0])}
        for i in range(1, n):
            after = {}
            for y in values:
                near = [table[x] for x in range(y - g[i - 1], y + g[i - 1] + 1) if x in table]
                if near:
                    after[y] = min(near) + abs(y - a[i])
            table = after
        for y, cost in table.items():
            if abs(y - start) <= g[n - 1] and cost < best:
                best = cost
    print(best)


main()
