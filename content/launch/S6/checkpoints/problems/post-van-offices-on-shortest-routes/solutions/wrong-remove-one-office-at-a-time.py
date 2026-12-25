import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    graph = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b = data[2 + 2 * i], data[3 + 2 * i]
        graph[a].append(b)
        graph[b].append(a)

    def search(source, gone):
        dist = [-1] * (n + 1)
        dist[source] = 0
        order = [source]
        for u in order:
            for v in graph[u]:
                if v != gone and dist[v] < 0:
                    dist[v] = dist[u] + 1
                    order.append(v)
        return dist

    start, end = search(1, 0), search(n, 0)
    length = start[n]
    if length < 0:
        print(-1, 0, 0)
        return
    possible = [v for v in range(1, n + 1) if start[v] >= 0 and start[v] + end[v] == length]
    certain = sum(1 for v in possible if v in (1, n) or search(1, v)[n] != length)
    print(length, len(possible), certain)


main()
