import sys


def count_suggestions(n, edges, s):
    adj = [[] for _ in range(n + 1)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    mark = [-1] * (n + 1)
    mark[s] = 0
    for y in adj[s]:
        mark[y] = 1
    total = 0
    for y in adj[s]:
        for x in adj[y]:
            if mark[x] < 0:
                mark[x] = 2
                total += 1  # viz: found
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s = data[:3]
    edges = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    print(count_suggestions(n, edges, s))


main()
