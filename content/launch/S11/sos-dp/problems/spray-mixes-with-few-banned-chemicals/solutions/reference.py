import sys
from operator import add


def usable_mixes(m, k, a, s):
    size = 1 << m
    f = [[0] * size for _ in range(k + 1)]
    for x in a:
        f[0][x] += 1
    for b in range(m):
        step = 1 << b
        if step * step < size:
            parts = [(slice(t, size, 2 * step), slice(t + step, size, 2 * step)) for t in range(step)]
        else:
            parts = [(slice(t, t + step), slice(t + step, t + 2 * step)) for t in range(0, size, 2 * step)]
        for low, high in parts:
            for j in range(k, -1, -1):
                old = f[j][low]
                if j:
                    f[j][low] = list(map(add, old, f[j - 1][high]))
                f[j][high] = list(map(add, f[j][high], old))  # viz: add
    return [sum(table[v] for table in f) for v in s]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, m, k = data[:4]
    print(*usable_mixes(m, k, data[4:4 + n], data[4 + n:]))


main()
