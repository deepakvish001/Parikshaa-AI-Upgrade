import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k, total = data[:4]
    mod = 1000000007
    base = [[0] * n for _ in range(n)]
    for i in range(m):
        base[data[4 + 2 * i] - 1][data[5 + 2 * i] - 1] = 1
    at = 4 + 2 * m
    dark = sorted((data[at + 2 * i], data[at + 2 * i + 1]) for i in range(k))

    def times(a, b):
        cols = list(zip(*b))
        return [[sum(map(mul, row, col)) % mod for col in cols] for row in a]

    ways = [[1] + [0] * (n - 1)]
    now = 0
    for t, x in dark + [(total, 0)]:
        gap, step = t - now, base
        while gap:
            if gap & 1:
                ways = times(ways, step)
            gap >>= 1
            if gap:
                step = times(step, step)
        now = t
        if x:
            ways[0][x - 1] = 0
    print(sum(ways[0]) % mod)


from operator import mul
main()
