import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    a = [int(v) for v in data[1:m + 1]]
    rest = [int(v) for v in data[m + 1:]]
    kids, at, nodes = {}, 1, [0]
    val = [a[0]]
    for u in nodes:
        kids[u] = [None, None]
        for side in (0, 1):
            if at < m and a[at] != -1:
                kids[u][side] = len(val)
                nodes.append(len(val))
                val.append(a[at])
            at += 1
    info = []

    def walk(u, path):
        info.append((len(path), path, val[u]))
        for side, letter in enumerate("LR"):
            if kids[u][side] is not None:
                walk(kids[u][side], path + letter)

    walk(0, "")
    rows = {}
    for r, path, v in sorted(info):
        rows.setdefault(r, []).append((path, v))
    q = rest[0]
    out = []
    for i in range(q):
        x, k = rest[1 + 2 * i], rest[2 + 2 * i]
        for r in rows:
            line = [v for _, v in rows[r]]
            if x in line:
                j = line.index(x)
                for _ in range(k % len(line)):
                    j += 1
                    if j == len(line):
                        j = 0
                out.append(line[j])
    print(*out)


main()
