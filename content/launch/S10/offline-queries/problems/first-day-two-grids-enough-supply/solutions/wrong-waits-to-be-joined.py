import sys


def first_days(supply, us, vs, asks_a, asks_b, needs):
    # supply[i] belongs to substation i + 1. Line of day d joins us[d - 1] and vs[d - 1].
    n, m, q = len(supply), len(us), len(needs)
    low = [0] * q
    high = [m + 1] * q
    waiting = list(range(q))
    while waiting:
        check = [[] for _ in range(m + 1)]
        for j in waiting:
            check[(low[j] + high[j]) // 2].append(j)
        group = list(range(n + 1))
        total = [0] + list(supply)

        def root(x):
            while group[x] != x:
                group[x] = group[group[x]]
                x = group[x]
            return x

        for day in range(m + 1):
            if day:
                u, v = root(us[day - 1]), root(vs[day - 1])
                if u != v:
                    group[u] = v
                    total[v] += total[u]  # viz: join
            for j in check[day]:
                x, y = root(asks_a[j]), root(asks_b[j])
                have = total[x] + (total[y] if x != y else 0)
                if have >= needs[j] and x == y:
                    high[j] = day  # viz: enough
                else:
                    low[j] = day + 1  # viz: short
        waiting = [j for j in waiting if low[j] < high[j]]
    return [d if d <= m else -1 for d in low]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = data[0], data[1], data[2]
    supply = data[3:3 + n]
    at = 3 + n + 2 * m
    lines = data[3 + n:at]
    rest = data[at:]
    for d in first_days(supply, lines[0::2], lines[1::2], rest[0:3 * q:3], rest[1:3 * q:3], rest[2:3 * q:3]):
        print(d)


main()
