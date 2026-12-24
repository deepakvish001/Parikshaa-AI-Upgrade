import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b = data[3 + 2 * i], data[4 + 2 * i]
        adj[a].append(b)
        adj[b].append(a)
    d = [-1] * (n + 1)
    d[1] = 0
    queue = [1]
    for u in queue:
        for v in adj[u]:
            if d[v] < 0:
                d[v] = d[u] + 1
                queue.append(v)
    print(-1 if d[n] < 0 else (d[n] + k - 1) // k * k)


main()
