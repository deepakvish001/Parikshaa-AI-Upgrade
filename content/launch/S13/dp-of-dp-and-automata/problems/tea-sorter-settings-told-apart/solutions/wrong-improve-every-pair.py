import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    lamp = data[2:2 + n]
    go = [[x - 1 for x in data[2 + n + m * s:2 + n + m * s + m]] for s in range(n)]
    far = 10 ** 9
    cost = [[0 if lamp[a] != lamp[b] else far for b in range(n)] for a in range(n)]
    changed = True
    while changed:
        changed = False
        for a in range(n):
            for b in range(n):
                for j in range(m):
                    c = cost[go[a][j]][go[b][j]] + 1
                    if c < cost[a][b]:
                        cost[a][b] = c
                        changed = True
    pairs = [cost[a][b] for a in range(n) for b in range(a + 1, n)]
    print(sum(c for c in pairs if c < far), sum(1 for c in pairs if c >= far))


main()
