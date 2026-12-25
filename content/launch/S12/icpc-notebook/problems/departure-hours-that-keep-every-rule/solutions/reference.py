import sys


def departures(n, K, windows, rules):
    # windows[i] = (lo, hi) of boat i + 1. rules hold (type, u, v, s). Return the hours, or [].
    width = K + 1
    total = 2 * n * width
    edges = [[] for _ in range(total)]

    def lit(boat, a):
        a = 1 if a < 1 else width if a > width else a
        return 2 * (boat * width + a - 1)

    def either(x, y):
        edges[x ^ 1].append(y)
        edges[y ^ 1].append(x)

    for i, (lo, hi) in enumerate(windows):
        either(lit(i, lo), lit(i, lo))
        either(lit(i, hi + 1) ^ 1, lit(i, hi + 1) ^ 1)
        for a in range(1, width):
            either(lit(i, a + 1) ^ 1, lit(i, a))
    for kind, u, v, s in rules:
        u -= 1
        v -= 1
        for a in range(1, K + 1):
            if kind == 1:
                either(lit(u, a) ^ 1, lit(v, s - a + 1) ^ 1)
            elif kind == 2:
                either(lit(u, a + 1), lit(v, s - a))
            else:
                either(lit(v, a) ^ 1, lit(u, a + s))
    low = [0] * total
    seen = [0] * total
    comp = [-1] * total
    stack = []
    clock = 0
    parts = 0
    for root in range(total):
        if seen[root]:
            continue
        work = [(root, 0)]
        while work:
            x, k = work.pop()
            if k == 0:
                clock += 1
                seen[x] = low[x] = clock
                stack.append(x)
            out = edges[x]
            while k < len(out):
                y = out[k]
                k += 1
                if not seen[y]:
                    work.append((x, k))
                    work.append((y, 0))
                    break
                if comp[y] < 0 and seen[y] < low[x]:
                    low[x] = seen[y]
            else:
                if low[x] == seen[x]:
                    while True:
                        y = stack.pop()
                        comp[y] = parts
                        if y == x:
                            break
                    parts += 1
                if work:
                    p = work[-1][0]
                    if low[x] < low[p]:
                        low[p] = low[x]
    hours = [0] * n
    for i in range(n):
        for a in range(1, width + 1):
            x = lit(i, a)
            if comp[x] == comp[x ^ 1]:
                return []
            if comp[x] < comp[x ^ 1]:
                hours[i] = a  # viz: hour
    return hours


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, m = data[:3]
    windows = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    rest = data[3 + 2 * n:]
    hours = departures(n, K, windows, [tuple(rest[4 * i:4 * i + 4]) for i in range(m)])
    if hours:
        print("YES")
        print(*hours)
    else:
        print("NO")


main()
