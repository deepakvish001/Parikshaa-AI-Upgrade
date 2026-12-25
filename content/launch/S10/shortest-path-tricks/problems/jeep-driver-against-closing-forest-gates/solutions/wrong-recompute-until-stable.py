import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, limit = data[:3]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[3 + 3 * i:6 + 3 * i]
        adj[u].append((v, w))
        adj[v].append((u, w))
    far = 10**18
    value = [[far] * (n + 1) for _ in range(limit + 1)]
    for k in range(limit + 1):
        value[k][n] = 0
    changed = True
    while changed:
        changed = False
        for u in range(1, n):
            for k in range(limit + 1):
                worst = 0
                for j in range(k + 1):
                    if len(adj[u]) <= j:
                        worst = far
                        break
                    choices = sorted(w + value[k - j][v] for v, w in adj[u])
                    worst = max(worst, choices[j])
                worst = min(worst, far)
                if worst < value[k][u]:
                    value[k][u] = worst
                    changed = True
    print(value[limit][1] if value[limit][1] < far else -1)


main()
