import sys


def grow(farms, p, depth, least):
    mean = sum(f[-1] for f in farms) / len(farms)
    if depth == 0:
        return mean
    n, total = len(farms), sum(f[-1] for f in farms)
    best = None
    for j in range(p):
        known = sorted((f[j], f[-1]) for f in farms if f[j] == f[j])
        gone = [f[-1] for f in farms if f[j] != f[j]]
        for side in (True, False):
            many, s = (len(gone), sum(gone)) if side else (0, 0.0)
            for i in range(len(known) - 1):
                many += 1
                s += known[i][1]
                if known[i][0] == known[i + 1][0] or many < least or n - many < least:
                    continue
                gain = s * s / many + (total - s) ** 2 / (n - many) - total * total / n
                if gain > 1e-6 and (best is None or gain > best[0] + 1e-9):
                    best = (gain, j, (known[i][0] + known[i + 1][0]) / 2, side)
    if best is None:
        return mean
    _, j, cut, side = best
    goes = [side if f[j] != f[j] else f[j] <= cut for f in farms]
    return (j, cut, side,
            grow([f for f, g in zip(farms, goes) if g], p, depth - 1, least),
            grow([f for f, g in zip(farms, goes) if not g], p, depth - 1, least))


def main():
    rows = [r.split() for r in sys.stdin.read().splitlines()]
    at = 1
    for _ in range(int(rows[0][0])):
        n, m, p = (int(v) for v in rows[at][1:])
        at += 1
        old = [[float(v) for v in r] for r in rows[at:at + n]]
        at += n
        new = [[float(v) for v in r] for r in rows[at:at + m]]
        at += m
        tree = grow(old, p, 3, 1 if n < 50 else 5)
        out = []
        for x in new:
            node = tree
            while isinstance(node, tuple):
                j, cut, side, a, b = node
                left = side if x[j] != x[j] else x[j] <= cut
                node = a if left else b
            out.append("%.3f" % node)
        print(" ".join(out))


main()
