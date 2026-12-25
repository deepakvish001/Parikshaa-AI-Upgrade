import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    far = [[None] * n for _ in range(n)]
    for i in range(n):
        far[i][i] = 0
    roads = []
    for i in range(m):
        u, v, length = data[3 + 3 * i:6 + 3 * i]
        u, v = u - 1, v - 1
        roads.append((u, v, length))
        if far[u][v] is None or 2 * length < far[u][v]:
            far[u][v] = far[v][u] = 2 * length
    for c in range(n):
        for a in range(n):
            for b in range(n):
                if far[a][c] is not None and far[c][b] is not None:
                    value = far[a][c] + far[c][b]
                    if far[a][b] is None or value < far[a][b]:
                        far[a][b] = value
    at = 3 + 3 * m
    people = [(data[at + 2 * i] - 1, 2 * data[at + 2 * i + 1]) for i in range(k)]
    best = None
    for v in range(n):
        if all(far[s][v] is not None for s, r in people):
            value = max(r + far[s][v] for s, r in people)
            if best is None or value < best:
                best = value
    for u, v, length in roads:
        if any(far[s][u] is None for s, r in people):
            continue
        for x in range(2 * length + 1):
            value = max(r + min(far[s][u] + x, far[s][v] + 2 * length - x) for s, r in people)
            if best is None or value < best:
                best = value
    print(-1 if best is None else best)


main()
