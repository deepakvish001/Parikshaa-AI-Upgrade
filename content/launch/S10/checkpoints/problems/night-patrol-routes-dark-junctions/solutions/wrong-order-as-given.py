import sys


def count_routes(n, roads, dark, total):
    # roads: (u, v) from u to v, dark: (t, x). Return the number of routes modulo 10^9 + 7.
    mod = 1000000007
    step = [[0] * n for _ in range(n)]
    for u, v in roads:
        step[u - 1][v - 1] = 1
    columns = []
    for _ in range(total.bit_length()):
        cols = list(zip(*step))
        columns.append(cols)
        step = [[sum(map(mul, row, col)) % mod for col in cols] for row in step]
    ways = [1] + [0] * (n - 1)
    now = 0
    for t, x in list(dark) + [(total, 0)]:
        gap = max(0, t - now)
        t = max(t, now)
        j = 0
        while gap:
            if gap & 1:
                ways = [sum(map(mul, ways, col)) % mod for col in columns[j]]
            gap >>= 1
            j += 1
        now = t
        if x:
            ways[x - 1] = 0  # viz: dark
    return sum(ways) % mod  # viz: finish


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k, total = data[:4]
    roads = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(m)]
    at = 4 + 2 * m
    dark = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(k)]
    print(count_routes(n, roads, dark, total))


from operator import mul
main()
