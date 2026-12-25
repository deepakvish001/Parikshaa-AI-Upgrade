import sys


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n = d[0]
    parent = [0, 0] + d[1:n]
    w = [0] + d[n:2 * n]
    s = [0] + d[2 * n:3 * n]
    g = [0] + d[3 * n:4 * n]
    kids = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        kids[parent[i]].append(i)
    dp = [0] * (n + 1)
    options = [None] * (n + 1)
    for v in range(n, 0, -1):
        total = sum(dp[c] for c in kids[v])
        mine = [(s[v], g[v] + total)]
        for c in kids[v]:
            mine += [(m, b + total - dp[c]) for m, b in options[c]]
            options[c] = None
        options[v] = mine
        dp[v] = min(m * w[v] + b for m, b in mine)
    print(dp[1])


main()
