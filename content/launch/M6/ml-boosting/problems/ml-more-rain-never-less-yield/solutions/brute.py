import sys


def best_value(rows, lam, lo, hi):
    top = -sum(r[1] for r in rows)
    w = top / (sum(r[2] for r in rows) + lam)
    if w < lo:
        w = lo
    if w > hi:
        w = hi
    return w


def loss(rows, lam, w):
    return sum(r[1] for r in rows) * w + 0.5 * (sum(r[2] for r in rows) + lam) * w * w


def grow(rows, up, lam, gamma, left_depth, lo, hi):
    w = best_value(rows, lam, lo, hi)
    options = []
    if left_depth > 0:
        here = loss(rows, lam, w)
        for j in range(len(up)):
            seen = sorted(set(r[0][j] for r in rows))
            for a, b in zip(seen, seen[1:]):
                c = (a + b) / 2
                one = [r for r in rows if r[0][j] <= c]
                two = [r for r in rows if r[0][j] > c]
                p, s = best_value(one, lam, lo, hi), best_value(two, lam, lo, hi)
                if up[j] and p > s:
                    continue
                options.append((here - loss(one, lam, p) - loss(two, lam, s), j, c, p, s, one, two))
    if not options:
        return w
    top = max(o[0] for o in options)
    if top <= gamma + 1e-9:
        return w
    for gain, j, c, p, s, one, two in options:
        if gain >= top - 1e-9:
            break
    wall_one, wall_two = hi, lo
    if up[j]:
        wall_one = wall_two = (p + s) / 2
    return (j, c, grow(one, up, lam, gamma, left_depth - 1, lo, wall_one), grow(two, up, lam, gamma, left_depth - 1, wall_two, hi))


def leaves(node):
    return leaves(node[2]) + leaves(node[3]) if isinstance(node, tuple) else 1


def ask(node, row):
    while isinstance(node, tuple):
        node = node[2] if row[node[0]] <= node[1] else node[3]
    return node


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, q = (int(v) for v in data[at:at + 3])
        lam, gamma, depth = float(data[at + 3]), float(data[at + 4]), int(data[at + 5])
        at += 6
        up = [int(v) for v in data[at:at + d]]
        at += d
        rows = []
        for _ in range(n):
            v = [int(z) for z in data[at:at + d + 2]]
            at += d + 2
            rows.append((v[:d], v[d], v[d + 1]))
        tree = grow(rows, up, lam, gamma, depth, float("-inf"), float("inf"))
        out = []
        for _ in range(q):
            out.append("%.6f" % ask(tree, [int(z) for z in data[at:at + d]]))
            at += d
        print(leaves(tree))
        print(" ".join(out))


main()
