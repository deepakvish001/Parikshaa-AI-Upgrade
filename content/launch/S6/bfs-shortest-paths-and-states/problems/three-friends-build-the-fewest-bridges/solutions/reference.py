import sys


def fewest_bridges(n, links, x, y, z):
    # links is a list of (a, b, w). Return the fewest new bridges, or -1.
    adj = [[] for _ in range(n + 1)]
    for a, b, w in links:
        adj[a].append((b, w))
        adj[b].append((a, w))
    big = 10**9
    total = [0] * (n + 1)
    for friend in (x, y, z):
        cost = [big] * (n + 1)
        cost[friend] = 0
        queue = deque([friend])
        while queue:
            u = queue.popleft()
            for v, w in adj[u]:
                if cost[u] + w < cost[v]:
                    cost[v] = cost[u] + w
                    if w:
                        queue.append(v)
                    else:
                        queue.appendleft(v)
        for u in range(1, n + 1):
            total[u] = min(big, total[u] + cost[u])  # viz: add
    best = min(total[1:])
    return best if best < big else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, x, y, z = data[:5]
    links = [tuple(data[5 + 3 * i:8 + 3 * i]) for i in range(m)]
    print(fewest_bridges(n, links, x, y, z))


from collections import deque

main()
