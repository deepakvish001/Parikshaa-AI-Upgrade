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
    x = rest[0]
    target = next(u for u in nodes if val[u] == x)
    up = {}
    for u in nodes:
        for c in kids[u]:
            if c is not None:
                up[c] = u
    chain, u = [], target
    while u in up:
        u = up[u]
        chain.append(u)
    best = len(chain)
    for mask in range(1 << len(chain)):
        swapped = {chain[i] for i in range(len(chain)) if mask >> i & 1}
        if len(swapped) >= best:
            continue
        row = [0]
        while row:
            if target in row:
                if row[-1] == target:
                    best = len(swapped)
                break
            nxt = []
            for u in row:
                pair = kids[u][::-1] if u in swapped else kids[u]
                nxt += [c for c in pair if c is not None]
            row = nxt
    print(best)


main()
