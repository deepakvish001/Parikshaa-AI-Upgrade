import sys


def mixed(pile):
    q = sum(pile) / len(pile)
    return 2 * q * (1 - q)


def build_tree(rows, depth):
    y = [r[-1] for r in rows]
    leaf = [(-1, 0.0, len(rows), sum(y))]
    if depth == 0 or min(y) == max(y):
        return leaf
    found = []
    for f in range(len(rows[0]) - 1):
        values = sorted(set(r[f] for r in rows))
        for a, b in zip(values, values[1:]):
            cut = (a + b) / 2
            left = [r[-1] for r in rows if r[f] <= cut]
            right = [r[-1] for r in rows if r[f] > cut]
            gl, gr = mixed(left), mixed(right)
            expected = sum(gl if r[f] <= cut else gr for r in rows) / len(rows)
            found.append((expected, f, cut))
    if not found:
        return leaf
    low = min(e for e, _, _ in found)
    _, f, cut = [x for x in found if x[0] < low + 1e-9][0]
    return ([(f, cut, len(rows), sum(y))]
            + build_tree([r for r in rows if r[f] <= cut], depth - 1)
            + build_tree([r for r in rows if r[f] > cut], depth - 1))


def main():
    lines = [[int(v) for v in r.split()] for r in sys.stdin.read().splitlines()]
    at = 1
    for _ in range(lines[0][0]):
        n, p, deep = lines[at]
        nodes = build_tree(lines[at + 1:at + 1 + n], deep)
        at += 1 + n
        print(len(nodes))
        for f, cut, many, ones in nodes:
            print("%d %.1f %d %d" % (f, cut, many, ones))


main()
