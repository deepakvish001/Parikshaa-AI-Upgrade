import sys


def route_offices(n, roads):
    # roads is a list of (a, b). Return (length, possible, certain).
    graph = [[] for _ in range(n + 1)]
    for a, b in roads:
        graph[a].append(b)
        graph[b].append(a)

    def search(source):
        dist = [-1] * (n + 1)
        dist[source] = 0
        order = [source]
        for u in order:
            for v in graph[u]:
                if dist[v] < 0:
                    dist[v] = dist[u] + 1
                    order.append(v)
        return dist

    start, end = search(1), search(n)
    length = start[n]
    if length < 0:
        return -1, 0, 0
    layer = [0] * (length + 1)
    for v in range(1, n + 1):
        if start[v] >= 0 and start[v] + end[v] == length:
            layer[start[v]] += 1  # viz: keep
    return length, sum(layer), layer.count(1)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(*route_offices(n, roads))


main()
