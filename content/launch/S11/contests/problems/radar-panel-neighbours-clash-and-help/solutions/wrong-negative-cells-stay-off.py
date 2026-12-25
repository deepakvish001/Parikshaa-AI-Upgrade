import sys


def max_flow(graph, source, sink):
    # graph[u] is a list of edges [to, capacity, reverse edge]
    flow = 0
    while True:
        level = [-1] * len(graph)
        level[sink] = 0
        queue = [sink]
        for u in queue:
            for edge in graph[u]:
                if level[edge[0]] < 0 and edge[2][1] > 0:
                    level[edge[0]] = level[u] + 1
                    queue.append(edge[0])
        if level[source] < 0:
            return flow
        pointer = [0] * len(graph)
        stack, path = [source], []
        while stack:
            u = stack[-1]
            if u == sink:
                push = min(edge[1] for edge in path)
                for edge in path:
                    edge[1] -= push
                    edge[2][1] += push
                flow += push
                del stack[1:]
                path.clear()
                continue
            edges = graph[u]
            i = pointer[u]
            while i < len(edges) and not (edges[i][1] > 0 and level[edges[i][0]] == level[u] - 1):
                i += 1
            pointer[u] = i
            if i < len(edges):
                stack.append(edges[i][0])
                path.append(edges[i])
            else:
                level[u] = -1
                stack.pop()
                if path:
                    path.pop()


def best_score(h, w, P, Q, v):
    # return the largest score over all sets of on cells
    source, sink = h * w, h * w + 1
    graph = [[] for _ in range(h * w + 2)]

    def add(a, b, capacity):
        forward = [b, capacity, None]
        backward = [a, 0, forward]
        forward[2] = backward
        graph[a].append(forward)
        graph[b].append(backward)

    constant = 0
    cost = [0] * (h * w)
    for r in range(h):
        for c in range(w):
            here = r * w + c
            black = (r + c) % 2
            if black:
                constant -= v[r][c]
                cost[here] += v[r][c]
            else:
                cost[here] -= v[r][c]
            for x, y in ((r, c + 1), (r + 1, c)):
                if x < h and y < w:
                    there = x * w + y  # viz: side
                    if black:
                        add(there, here, P)
                    else:
                        add(here, there, P)
            for x, y in ((r + 1, c - 1), (r + 1, c + 1)):
                if x < h and 0 <= y < w:
                    there = x * w + y  # viz: corner
                    if black:
                        constant -= Q
                        cost[here] += Q
                        add(there, here, Q)
                    else:
                        cost[here] -= Q
                        add(here, there, Q)
    for here in range(h * w):
        r, c = divmod(here, w)
        if v[r][c] < 0:
            if (r + c) % 2:
                add(source, here, 10**9)
            else:
                add(here, sink, 10**9)
        if cost[here] > 0:
            add(here, sink, cost[here])
        else:
            constant += cost[here]
            add(source, here, -cost[here])
    return -(constant + max_flow(graph, source, sink))


def main():
    data = sys.stdin.read().split()
    h, w, P, Q = map(int, data[:4])
    v = [[int(x) for x in data[4 + r * w:4 + (r + 1) * w]] for r in range(h)]
    print(best_score(h, w, P, Q, v))


main()
