import sys


def first_levels(b, cables, asks):
    # cables: (u, v, w), asks: (a, c), posts numbered from 1. Return one level or -1 for each ask.
    n = len(b)
    root = list(range(n))
    total = list(b)
    level = [0] * n
    parent = [-1] * n

    def find(x):
        while root[x] != x:
            root[x] = root[root[x]]
            x = root[x]
        return x

    for u, v, w in sorted(cables, key=lambda cable: cable[2]):
        x, y = find(u - 1), find(v - 1)
        if x != y:
            node = len(root)
            root.append(node)
            parent.append(-1)
            level.append(w)
            total.append(total[x] + total[y])  # viz: merge
            root[x] = root[y] = node
            parent[x] = parent[y] = node
    size = len(parent)
    best = [-1] * size
    depth = [0] * size
    top = [0] * size
    for node in range(size - 1, -1, -1):
        above = parent[node]
        if above < 0:
            top[node] = node
        else:
            top[node] = top[above]
            depth[node] = depth[above] + 1
            best[node] = best[above]
        if total[node] >= 0 and (above < 0 or level[above] > level[node]):
            best[node] = level[node]  # viz: lit
    up = [[above if above >= 0 else node for node, above in enumerate(parent)]]
    for _ in range(max(depth).bit_length()):
        last = up[-1]
        up.append([last[x] for x in last])
    answers = []
    for a, c in asks:
        x, y = a - 1, c - 1
        if top[x] != top[y]:
            answers.append(-1)
            continue
        if depth[x] < depth[y]:
            x, y = y, x
        gap = depth[x] - depth[y]
        j = 0
        while gap:
            if gap & 1:
                x = up[j][x]
            gap >>= 1
            j += 1
        if x != y:
            for row in reversed(up):
                if row[x] != row[y]:
                    x, y = row[x], row[y]
            x = parent[x]
        answers.append(best[x])
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    b = data[3:3 + n]
    at = 3 + n
    cables = [data[at + 3 * i:at + 3 * i + 3] for i in range(m)]
    at += 3 * m
    asks = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(q)]
    print(*first_levels(b, cables, asks), sep="\n")


main()
