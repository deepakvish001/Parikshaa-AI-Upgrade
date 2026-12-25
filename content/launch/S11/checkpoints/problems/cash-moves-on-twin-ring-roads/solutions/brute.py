import sys


def flow(cols):
    n = len(cols)
    S, T = 2 * n, 2 * n + 1
    cap = [dict() for _ in range(2 * n + 2)]

    def road(a, b, c, back):
        cap[a][b] = cap[a].get(b, 0) + c
        cap[b][a] = cap[b].get(a, 0) + back

    for i, (p, s, w, g, h) in enumerate(cols):
        for node, value in ((2 * i, p), (2 * i + 1, s)):
            if value > 0:
                road(S, node, value, 0)
            else:
                road(node, T, -value, 0)
        road(2 * i, 2 * i + 1, w, w)
        j = (i + 1) % n
        if j != i:
            road(2 * i, 2 * j, g, g)
            road(2 * i + 1, 2 * j + 1, h, h)
    total = 0
    while True:
        came = {S: None}
        todo = [S]
        for u in todo:
            for v, c in cap[u].items():
                if c > 0 and v not in came:
                    came[v] = u
                    todo.append(v)
        if T not in came:
            return total
        path, v = [], T
        while v != S:
            path.append((came[v], v))
            v = came[v]
        push = min(cap[u][v] for u, v in path)
        for u, v in path:
            cap[u][v] -= push
            cap[v][u] += push
        total += push


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    cols = [data[2 + 5 * i:7 + 5 * i] for i in range(n)]
    at = 2 + 5 * n
    for _ in range(q):
        cols[data[at] - 1] = data[at + 1:at + 6]
        at += 6
        print(flow(cols))


main()
