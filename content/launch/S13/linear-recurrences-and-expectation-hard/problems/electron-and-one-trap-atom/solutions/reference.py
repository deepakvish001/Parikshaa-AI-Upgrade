import sys


MOD = 998244353


def hops_with_trap(n, b, s, w):
    # w[i] are the 2b weights of atom i, for i = 1..n (w[0] is empty). Return the answers for traps 1..n.
    band = range(1, b + 1)
    rows = [[0] * (2 * b + 1) for _ in range(n + b + 1)]  # rows[i][b + d] is column i + d
    hops = [0] * (n + b + 1)
    for i in range(1, n + 1):
        row = rows[i]
        for d in band:
            if i - d >= 1:
                row[b - d] = -w[i][b - d]
            if i + d <= n:
                row[b + d] = -w[i][b + d - 1]
        row[b] = hops[i] = sum(w[i])
    # elimination: after it, up[i][u] is entry (i, i+u) divided by the pivot, low[i][u] the factor of row i+u
    pivot = [0] * (n + b + 1)
    up = [[0] * (b + 1) for _ in range(n + b + 1)]
    low = [[0] * (b + 1) for _ in range(n + b + 1)]
    for i in range(1, n + 1):
        row = rows[i]
        inv = pivot[i] = pow(row[b], MOD - 2, MOD)
        for u in band:
            up[i][u] = row[b + u] * inv % MOD
        for t in band:
            if i + t <= n:
                below = rows[i + t]
                f = below[b - t] * inv % MOD
                low[i][t] = f
                for u in band:
                    below[b - t + u] = (below[b - t + u] - f * row[b + u]) % MOD
                hops[i + t] = (hops[i + t] - f * hops[i]) % MOD  # viz: down
    # row s of the inverse, first half
    line = [0] * (n + b + 1)
    line[s] = 1
    for i in range(s, n + 1):
        for u in band:
            line[i + u] = (line[i + u] - line[i] * up[i][u]) % MOD
        line[i] = line[i] * pivot[i] % MOD
    size = range(b + 1)
    near = [[0] * (b + 1) for _ in size]  # inverse at rows and columns i..i+b
    chance = [0] * (n + 1)
    for i in range(n, 0, -1):
        hops[i] = (hops[i] * pivot[i] - sum(up[i][u] * hops[i + u] for u in band)) % MOD
        line[i] = (line[i] - sum(low[i][u] * line[i + u] for u in band)) % MOD
        new = [[0] + near[r][:b] for r in size]
        new = [[0] * (b + 1)] + new[:b]
        for v in band:
            new[0][v] = -sum(up[i][u] * new[u][v] for u in band) % MOD
            new[v][0] = -sum(low[i][u] * new[v][u] for u in band) % MOD
        new[0][0] = (pivot[i] - sum(up[i][u] * new[u][0] for u in band)) % MOD
        near = new
        chance[i] = line[i] * pow(near[0][0], MOD - 2, MOD) % MOD  # viz: back
    return [(hops[s] - chance[i] * hops[i]) % MOD for i in range(1, n + 1)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, b, s = data[:3]
    w = [[]] + [data[3 + 2 * b * i : 3 + 2 * b * (i + 1)] for i in range(n)]
    print(*hops_with_trap(n, b, s, w))


main()
