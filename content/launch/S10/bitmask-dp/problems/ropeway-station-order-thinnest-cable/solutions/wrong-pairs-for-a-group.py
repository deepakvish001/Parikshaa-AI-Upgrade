import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    pair = [[0] * n for _ in range(n)]
    for s, c in zip(data[2::2], data[3::2]):
        vs = [i for i in range(n) if s[i] == "1"]
        for x in vs:
            for y in vs:
                if x != y:
                    pair[x][y] += int(c)
    degree = [sum(row) for row in pair]
    size = 1 << n
    cut = [0] * size
    best = [0] * size
    for mask in range(1, size):
        v = (mask & -mask).bit_length() - 1
        rest = mask & (mask - 1)
        joined = sum(pair[v][u] for u in range(n) if rest >> u & 1)
        cut[mask] = cut[rest] + degree[v] - 2 * joined
        low = min(best[mask ^ (1 << i)] for i in range(n) if mask >> i & 1)
        best[mask] = max(low, cut[mask])
    print(best[-1])


main()
