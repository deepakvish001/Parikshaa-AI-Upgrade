import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    w = data[1:2 * n + 1:2]
    g = data[2:2 * n + 2:2]
    rest = data[2 * n + 1:]
    near = [[] for _ in range(n + 1)]
    for a, b in zip(rest[::2], rest[1::2]):
        near[a].append(b)
        near[b].append(a)
    answer = None
    for root in range(1, n + 1):
        parent = [0] * (n + 1)
        order = [root]
        for v in order:
            for u in near[v]:
                if u != parent[v]:
                    parent[u] = v
                    order.append(u)
        kids = [[] for _ in range(n + 1)]
        for v in reversed(order):
            held = top = 0
            for gap, peak, keep in sorted(kids[v]):
                top = max(top, held + peak)
                held += keep
            top = max(top, held + w[v - 1])
            kids[parent[v]].append((g[v - 1] - top, top, g[v - 1]))
        if answer is None or (top, root) < answer:
            answer = (top, root)
    print(*answer)


main()
