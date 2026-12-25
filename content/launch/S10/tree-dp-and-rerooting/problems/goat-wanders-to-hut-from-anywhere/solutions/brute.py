import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    huts = set(data[2:2 + k])
    near = [[] for _ in range(n + 1)]
    for i in range(2 + k, len(data), 4):
        u, v, t, w = data[i:i + 4]
        near[u].append((v, t, w))
        near[v].append((u, t, w))
    table = [[0.0] * (n + 1) for _ in range(n)]
    for u in range(1, n + 1):
        row = table[u - 1]
        row[u - 1] = 1.0
        if u in huts:
            continue
        total = sum(w for _, _, w in near[u])
        for v, t, w in near[u]:
            row[v - 1] -= w / total
            row[n] += t * w / total
    for c in range(n):
        p = max(range(c, n), key=lambda r: abs(table[r][c]))
        table[c], table[p] = table[p], table[c]
        for r in range(n):
            if r != c and table[r][c]:
                f = table[r][c] / table[c][c]
                for j in range(c, n + 1):
                    table[r][j] -= f * table[c][j]
    print(*["%.9f" % (table[i][n] / table[i][i]) for i in range(n)])


main()
