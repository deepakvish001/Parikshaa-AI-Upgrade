import sys


def side(cellz):
    return [sum(c[k] for c in cellz) for k in range(3)]


def best(rows, lam, low):
    found = []
    for f, row in enumerate(rows):
        G, H, _ = side(row)
        for b in range(len(row) - 1):
            a, c = side(row[:b + 1]), side(row[b + 1:])
            if a[2] < low or c[2] < low:
                continue
            gain = a[0] ** 2 / (a[1] + lam) + c[0] ** 2 / (c[1] + lam) - G ** 2 / (H + lam)
            found.append((gain, f, b))
    top = max([x[0] for x in found], default=0.0)
    if top <= 1e-9:
        return 0.0, -1, -1
    return next(x for x in found if x[0] >= top - 1e-9)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        m, d, B, lam, low = data[at:at + 5]
        at += 5
        node = []
        for f in range(d):
            node.append([data[at + 3 * b:at + 3 * b + 3] for b in range(B)])
            at += 3 * B
        small = [[[0, 0, 0] for _ in range(B)] for _ in range(d)]
        for _ in range(m):
            g, h = data[at], data[at + 1]
            for f in range(d):
                cell = small[f][data[at + 2 + f]]
                cell[0] += g
                cell[1] += h
                cell[2] += 1
            at += 2 + d
        big = [[[node[f][b][k] - small[f][b][k] for k in range(3)] for b in range(B)] for f in range(d)]
        print("%.6f %d %d" % best(small, lam, low))
        print("%.6f %d %d" % best(big, lam, low))


main()
