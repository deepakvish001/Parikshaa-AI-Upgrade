import sys


def least_trouble(n, k, d, p, walls):
    # p[i][j] is the cost of level j+1 for box i (0-based); a wall is (u, v, w) with boxes from 1.
    level = [min(range(k), key=lambda j: sum(row[j] for row in p))] * n
    near = [[] for _ in range(n)]
    for u, v, w in walls:
        near[u - 1].append((v - 1, w))
        near[v - 1].append((u - 1, w))
    changed = True
    while changed:
        changed = False
        for i in range(n):
            costs = []
            for j in range(k):
                if all(abs(j - level[o]) <= d for o, _ in near[i]):
                    costs.append((p[i][j] + sum(w * abs(j - level[o]) for o, w in near[i]), j))
            cost, j = min(costs)
            now = p[i][level[i]] + sum(w * abs(level[i] - level[o]) for o, w in near[i])
            if cost < now:
                level[i] = j
                changed = True
    return sum(p[i][level[i]] for i in range(n)) + sum(w * abs(level[u - 1] - level[v - 1]) for u, v, w in walls)
    source, sink = n * (k - 1), n * (k - 1) + 1
    far = 10**14
    graph = [[] for _ in range(sink + 1)]
    to, cap = [], []

    def arc(a, b, forward, back=0):
        graph[a].append(len(to))
        to.append(b)
        cap.append(forward)
        graph[b].append(len(to))
        to.append(a)
        cap.append(back)

    for i in range(n):
        first = i * (k - 1)
        arc(source, first, p[i][0])  # viz: chain
        for j in range(1, k - 1):
            arc(first + j - 1, first + j, p[i][j], far)
        arc(first + k - 2, sink, p[i][k - 1])
    for u, v, w in walls:
        a, b = (u - 1) * (k - 1), (v - 1) * (k - 1)
        for j in range(k - 1):
            arc(a + j, b + j, w, w)
        for j in range(k - 1 - d):
            arc(a + j + d, b + j, far)
            arc(b + j + d, a + j, far)

    total = 0
    while True:
        dist = [-1] * (sink + 1)
        dist[sink] = 0
        queue = [sink]
        for node in queue:
            for e in graph[node]:
                other = to[e]
                if dist[other] < 0 and cap[e ^ 1] > 0:
                    dist[other] = dist[node] + 1
                    queue.append(other)
        if dist[source] < 0:
            return total
        nxt = [0] * (sink + 1)
        path = []
        node = source
        while True:
            if node == sink:
                push = min([cap[e] for e in path])
                for e in path:
                    cap[e] -= push
                    cap[e ^ 1] += push
                total += push  # viz: push
                path = []
                node = source
                continue
            edges = graph[node]
            at = nxt[node]
            step = dist[node] - 1
            while at < len(edges):
                e = edges[at]
                if cap[e] > 0 and dist[to[e]] == step:
                    break
                at += 1
            nxt[node] = at
            if at < len(edges):
                path.append(edges[at])
                node = to[edges[at]]
                continue
            if node == source:
                break
            dist[node] = -1
            node = to[path.pop() ^ 1]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, m, k, d = data[:4]
    p = [data[4 + i * k:4 + (i + 1) * k] for i in range(n)]
    rest = data[4 + n * k:]
    walls = [(rest[3 * i], rest[3 * i + 1], rest[3 * i + 2]) for i in range(m)]
    print(least_trouble(n, k, d, p, walls))


main()
