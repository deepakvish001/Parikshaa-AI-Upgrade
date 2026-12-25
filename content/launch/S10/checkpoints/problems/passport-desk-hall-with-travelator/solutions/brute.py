import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:n + 1]]
    c = [int(x) for x in data[n + 1:2 * n + 1]]
    rest = data[2 * n + 1:]
    roads = [(int(rest[i]) - 1, int(rest[i + 1]) - 1, int(rest[i + 2])) for i in range(0, len(rest), 3)]
    near = [[] for _ in range(n)]
    for j, (u, v, w) in enumerate(roads):
        near[u].append((v, w, j))
        near[v].append((u, w, j))
    best = None
    for hall in range(n):
        for fast in range(-1, n - 1):
            total = c[hall]
            stack = [(hall, -1, 0)]
            while stack:
                at, came, far = stack.pop()
                total += p[at] * far
                for to, w, j in near[at]:
                    if to != came:
                        stack.append((to, at, far + (0 if j == fast else w)))
            if best is None or (total, hall + 1) < best:
                best = (total, hall + 1)
    print(*best)


main()
