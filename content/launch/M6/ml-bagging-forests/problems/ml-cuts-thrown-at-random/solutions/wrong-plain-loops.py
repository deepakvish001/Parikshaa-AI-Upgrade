import sys


def grow(X, y, u, depth, min_rows):
    d = len(X[0])
    tree = []
    nodes = [(list(range(len(y))), 0)]
    k = 0
    while k < len(nodes):
        rows, level = nodes[k]
        n = len(rows)
        ys = [y[i] for i in rows]
        s = sum(ys)
        node = (-1, 0.0, -1, -1, s / n)
        if level < depth and n >= min_rows and min(ys) < max(ys):
            best, ask, cut = None, -1, 0.0
            for j in range(d):
                column = [X[i][j] for i in rows]
                lo, hi = min(column), max(column)
                if lo == hi:
                    continue
                c = lo + u[k][j] * (hi - lo)
                nl, sl = 0, 0
                for x, v in zip(column, ys):
                    if x <= c:
                        nl += 1
                        sl += v
                fall = (sl * sl / nl + (s - sl) ** 2 / (n - nl) - s * s / n) / n
                if best is None or fall > best + 1e-9:
                    best, ask, cut = fall, j, c
            if ask >= 0:
                node = (ask, cut, len(nodes), len(nodes) + 1, s / n)
                nodes.append(([i for i in rows if X[i][ask] <= cut], level + 1))
                nodes.append(([i for i in rows if X[i][ask] > cut], level + 1))
        tree.append(node)
        k += 1
    return tree


def thrown_guess(X, y, U, depth, min_rows, Q):
    total = [0.0] * len(Q)
    for u in U:
        tree = grow(X, y, u, depth, min_rows)
        for i, x in enumerate(Q):
            f, cut, a, b, value = tree[0]
            while a >= 0:
                f, cut, a, b, value = tree[a if x[f] <= cut else b]
            total[i] += value
    return [v / len(U) for v in total]


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        at += rows * cols
        flat = [float(v) for v in data[at - rows * cols:at]]
        return [flat[i * cols:(i + 1) * cols] for i in range(rows)]

    for _ in range(int(data[0])):
        n, d, b, K, q, depth, min_rows = (int(v) for v in data[at:at + 7])
        at += 7
        X = table(n, d)
        y = [int(v) for v in table(1, n)[0]]
        U = [table(K, d) for _ in range(b)]
        Q = table(q, d)
        print(" ".join("%.8f" % v for v in thrown_guess(X, y, U, depth, min_rows, Q)))


main()
