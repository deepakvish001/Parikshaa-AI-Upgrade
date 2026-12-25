import sys


def main():
    data = sys.stdin.read().split()
    n, r = int(data[0]), int(data[1])
    up = [0, 0] + [int(x) for x in data[2:n + 1]]
    busy, has = data[n + 1], data[n + 2]
    graph = [[] for _ in range(n + 1)]
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        graph[i].append(up[i])
        graph[up[i]].append(i)
        depth[i] = depth[up[i]] + 1
    covered = [False] * (n + 1)

    def spread(sources):
        dist = [-1] * (n + 1)
        for s in sources:
            dist[s] = 0
        order = list(sources)
        for u in order:
            covered[u] = True
            if dist[u] == r:
                continue
            for v in graph[u]:
                if dist[v] < 0:
                    dist[v] = dist[u] + 1
                    order.append(v)

    spread([i for i in range(1, n + 1) if has[i - 1] == "1"])
    total = 0
    for v in sorted(range(1, n + 1), key=lambda x: -depth[x]):
        if busy[v - 1] == "1" and not covered[v]:
            c = v
            for _ in range(r):
                if c > 1:
                    c = up[c]
            total += 1
            spread([c])
    print(total)


main()
