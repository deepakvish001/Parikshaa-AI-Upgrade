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
    out, odd_before = [], 0
    for r in sorted(rows):
        line = [v for _, v in rows[r]]
        out += line[::-1] if odd_before % 2 else line
        odd_before += len(line) % 2
    print(*out)


main()
