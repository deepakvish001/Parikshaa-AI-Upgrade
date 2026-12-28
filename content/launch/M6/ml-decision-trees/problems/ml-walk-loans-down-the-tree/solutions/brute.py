import sys


def walk_down(rows, nodes):
    out = []
    for x in rows:
        i, asked = 0, 0
        while nodes[i][2] != -1:
            f, limit, l, r, _ = nodes[i]
            i = r if x[f] > limit else l
            asked += 1
        out.append((nodes[i][4], asked))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        nodes = []
        for _ in range(m):
            f, th, l, r, v = data[at:at + 5]
            nodes.append((int(f), float(th), int(l), int(r), float(v)))
            at += 5
        rows = []
        for _ in range(n):
            rows.append([float(x) for x in data[at:at + d]])
            at += d
        for v, asked in walk_down(rows, nodes):
            print("%.6f %d" % (v, asked))


main()
