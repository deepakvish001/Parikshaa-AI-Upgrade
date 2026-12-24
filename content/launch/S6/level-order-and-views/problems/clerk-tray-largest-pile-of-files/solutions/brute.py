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
    best, name = 0, -1
    # tray size right after putting a file = 1 + left turns on its path; visit in the clerk's order
    def turns(path):
        return 1 + path.count("L")
    order = sorted(info, key=lambda t: t[1])  # order of being put: every node before its left, left before right
    for r, path, v in order:
        if turns(path) > best:
            best, name = turns(path), v
    print(best, name)


main()
