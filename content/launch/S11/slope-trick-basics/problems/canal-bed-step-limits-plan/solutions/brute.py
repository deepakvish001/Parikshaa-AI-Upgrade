import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    lo = [int(x) for x in data[n + 1:2 * n]]
    hi = [int(x) for x in data[2 * n:3 * n - 1]]
    reach = sum(max(abs(x), abs(y)) for x, y in zip(lo, hi))
    bottom = min(a) - reach
    values = range(bottom, max(a) + reach + 1)
    tables = [None] * n
    tables[n - 1] = {x: abs(x - a[n - 1]) for x in values}
    for i in range(n - 2, -1, -1):
        after = tables[i + 1]
        now = {}
        for x in values:
            best = 10**18
            for y in range(x + lo[i], x + hi[i] + 1):
                if y in after and after[y] < best:
                    best = after[y]
            now[x] = best + abs(x - a[i])
        tables[i] = now
    h = []
    for i in range(n):
        choices = values if i == 0 else range(h[-1] + lo[i - 1], h[-1] + hi[i - 1] + 1)
        h.append(min((tables[i][y], y) for y in choices if y in tables[i])[1])
    print(tables[0][h[0]])
    print(*h)


main()
