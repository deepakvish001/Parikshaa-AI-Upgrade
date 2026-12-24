import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    near = [[] for _ in range(n)]
    for v in range(1, n):
        p = data[v] - 1
        d = data[n - 1 + v]
        c = data[2 * (n - 1) + v]
        near[p].append((v, c if d == 1 else 0))
        near[v].append((p, c if d == 0 else 0))
    best = None
    for s in range(n):
        total, top = 0, 0
        stack = [(s, -1)]
        while stack:
            v, came = stack.pop()
            for u, c in near[v]:
                if u != came:
                    total += c
                    top = max(top, c)
                    stack.append((u, v))
        if best is None or (total - top, s) < best:
            best = (total - top, s)
    print(best[1] + 1, best[0])


main()
