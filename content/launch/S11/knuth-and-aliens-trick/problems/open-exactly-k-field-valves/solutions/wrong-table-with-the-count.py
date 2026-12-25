import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    cap = [0] + [int(v) for v in data[2 : 2 + n]]
    p = [0, 0] + [int(v) for v in data[2 + n :: 2]]
    w = [0, 0] + [int(v) for v in data[3 + n :: 2]]
    low = -(10**12)
    tables = [[[0]] for _ in range(n + 1)]
    for v in range(n, 0, -1):
        limit = cap[v]
        here = tables[v]
        if v == 1:
            best = max((row[k] for row in here if k < len(row)), default=low)
            print(best if best > low else -1)
            return
        flat = []
        for j, row in enumerate(here[: limit + 1]):
            for c, value in enumerate(row):
                while len(flat) <= c:
                    flat.append(low)
                flat[c] = max(flat[c], value)
        short = []
        for row in here[:limit]:
            for c, value in enumerate(row):
                while len(short) <= c:
                    short.append(low)
                short[c] = max(short[c], value)
        up = p[v]
        old = tables[up]
        size = max(len(row) for row in old) + max(len(flat), len(short) + 1) - 1
        size = min(size, k + 1)
        new = [[low] * size for _ in range(min(len(old) + 1, cap[up] + 1))]
        for used, row in enumerate(old):
            for a, value in enumerate(row):
                if value <= low:
                    continue
                for b, other in enumerate(flat[: size - a]):
                    if value + other > new[used][a + b]:
                        new[used][a + b] = value + other
                if used < cap[up]:
                    for b, other in enumerate(short[: max(0, size - a - 1)]):
                        total = value + other + w[v]
                        if total > new[used + 1][a + b + 1]:
                            new[used + 1][a + b + 1] = total
        tables[up] = new


main()
