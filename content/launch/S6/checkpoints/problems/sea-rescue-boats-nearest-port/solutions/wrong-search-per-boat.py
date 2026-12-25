import sys


def main():
    d = sys.stdin.read().split()
    n, m, k = int(d[0]), int(d[1]), int(d[2])
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = int(d[3 + 2 * i]), int(d[4 + 2 * i])
        adj[u].append(v)
        adj[v].append(u)
    bases = [int(x) for x in d[3 + 2 * m:]]
    best = [None] * (n + 1)
    for b in bases:
        dist = [-1] * (n + 1)
        dist[b] = 0
        queue = [b]
        for x in queue:
            for y in adj[x]:
                if dist[y] < 0:
                    dist[y] = dist[x] + 1
                    queue.append(y)
        for x in queue:
            if best[x] is None or (dist[x], b) < best[x]:
                best[x] = (dist[x], b)
    out = [sum(1 for x in range(1, n + 1) if best[x] and best[x][1] == b) for b in bases]
    out.append(sum(1 for x in range(1, n + 1) if best[x] is None))
    print(*out)


main()
