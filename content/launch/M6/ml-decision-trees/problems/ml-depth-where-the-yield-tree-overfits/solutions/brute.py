import sys


def depth_of(tree):
    deepest, stack = 0, [(0, 0)]
    while stack:
        node, d = stack.pop()
        deepest = max(deepest, d)
        if tree[node][2] >= 0:
            stack += [(tree[node][2], d + 1), (tree[node][3], d + 1)]
    return deepest


def error(tree, farms, limit):
    total = 0.0
    for farm in farms:
        node, d = 0, 0
        while tree[node][2] >= 0 and d < limit:
            f, cut, l, r, _ = tree[node]
            node = l if farm[f] <= cut else r
            d += 1
        total += (tree[node][4] - farm[-1]) ** 2
    return total / len(farms)


def main():
    rows = [r.split() for r in sys.stdin.read().splitlines()]
    at = 1
    for _ in range(int(rows[0][0])):
        nodes, p, n, m = map(int, rows[at])
        at += 1
        tree = [(int(r[0]), float(r[1]), int(r[2]), int(r[3]), float(r[4])) for r in rows[at:at + nodes]]
        at += nodes
        old = [[float(v) for v in r] for r in rows[at:at + n]]
        at += n
        new = [[float(v) for v in r] for r in rows[at:at + m]]
        at += m
        deep = depth_of(tree)
        a = [error(tree, old, d) for d in range(deep + 1)]
        b = [error(tree, new, d) for d in range(deep + 1)]
        best = [d for d in range(deep + 1) if b[d] < min(b) + 1e-9][0]
        print(" ".join("%.6f" % v for v in a))
        print(" ".join("%.6f" % v for v in b))
        print(best)


main()
