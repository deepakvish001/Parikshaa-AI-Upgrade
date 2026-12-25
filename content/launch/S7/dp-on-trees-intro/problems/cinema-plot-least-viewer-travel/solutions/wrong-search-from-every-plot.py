import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    seen = data[1:1 + n]
    plot = data[1 + n:1 + 2 * n]
    rest = data[1 + 2 * n:]
    near = [[] for _ in range(n)]
    for v in range(1, n):
        p = rest[v - 1] - 1
        w = rest[n - 1 + v - 1]
        near[p].append((v, w))
        near[v].append((p, w))
    best = None
    for s in range(n):
        if not plot[s]:
            continue
        total = 0
        stack = [(s, -1, 0)]
        while stack:
            v, came, far = stack.pop()
            total += far * seen[v]
            for u, w in near[v]:
                if u != came:
                    stack.append((u, v, far + w))
        if best is None or (total, s) < best:
            best = (total, s)
    print(best[1] + 1, best[0])


main()
