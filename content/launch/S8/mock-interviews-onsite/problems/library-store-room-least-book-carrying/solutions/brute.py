import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    crates = data[1:n + 1]
    near = [[] for _ in range(n)]
    for i in range(1, n):
        p, w = data[n + 1 + 2 * (i - 1)] - 1, data[n + 2 + 2 * (i - 1)]
        near[p].append((i, w))
        near[i].append((p, w))
    best = None
    for start in range(n):
        total = 0
        todo = [(start, -1, 0)]
        while todo:
            v, came, far = todo.pop()
            total += crates[v] * far
            for u, w in near[v]:
                if u != came:
                    todo.append((u, v, far + w))
        if best is None or total < best[0]:
            best = (total, start + 1)
    print(best[1], best[0])


main()
