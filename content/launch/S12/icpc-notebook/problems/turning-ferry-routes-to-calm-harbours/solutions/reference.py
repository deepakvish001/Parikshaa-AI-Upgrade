import sys


def cheapest(size, arcs, source, sink, need):
    graph = [[] for _ in range(size)]
    for u, v, cap, cost in arcs:
        graph[u].append([v, cap, cost, len(graph[v])])
        graph[v].append([u, 0, -cost, len(graph[u]) - 1])
    total = 0
    for _ in range(need):
        far = [10**18] * size
        far[source] = 0
        via = [None] * size
        queue = [source]
        waiting = [False] * size
        for x in queue:
            waiting[x] = False
            base = far[x]
            for arc in graph[x]:
                y = arc[0]
                if arc[1] and base + arc[2] < far[y]:
                    far[y] = base + arc[2]
                    via[y] = arc
                    if not waiting[y]:
                        waiting[y] = True
                        queue.append(y)
        total += far[sink]
        y = sink
        while y != source:
            arc = via[y]
            back = graph[y][arc[3]]
            arc[1] -= 1
            back[1] += 1
            y = back[0]
    return total


def least_bill(n, w, routes):
    # w[0] is island 1. routes holds (u, v, c). Return the smallest total.
    m = len(routes)
    out = [0] * (n + 1)
    into = [0] * (n + 1)
    arcs = []
    for u, v, c in routes:
        out[u] += 1
        into[v] += 1
        arcs.append((u, v, 1, c))
    source, sink = 0, n + 1
    shift = 10**7
    total = 0
    for i in range(1, n + 1):
        lean = out[i] - into[i]

        def pay(given):
            return w[i - 1] * (lean - 2 * (given - into[i])) ** 2

        total += pay(0)
        for t in range(1, out[i] + into[i] + 1):
            arcs.append((source, i, 1, pay(t) - pay(t - 1) + shift))  # viz: step
        if into[i]:
            arcs.append((i, sink, into[i], 0))
    return total + cheapest(n + 2, arcs, source, sink, m) - shift * m


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    w = data[2:2 + n]
    rest = data[2 + n:]
    print(least_bill(n, w, [tuple(rest[3 * j:3 * j + 3]) for j in range(m)]))


main()
