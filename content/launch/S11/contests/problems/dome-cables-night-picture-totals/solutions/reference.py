import sys


def received_totals(n, events):
    # events is a list of (kind, a, b) with domes from 1. Return n totals.
    q = len(events)
    size_t = 1
    while size_t < q:
        size_t *= 2
    tree = [[] for _ in range(2 * size_t)]

    def cover(lo, hi, edge):
        lo += size_t
        hi += size_t
        while lo < hi:
            if lo & 1:
                tree[lo].append(edge)
                lo += 1
            if hi & 1:
                hi -= 1
                tree[hi].append(edge)
            lo >>= 1
            hi >>= 1

    born = {}
    for i, (kind, a, b) in enumerate(events):
        if kind == 3:
            continue
        key = (a, b) if a < b else (b, a)
        if kind == 1:
            born[key] = i
        else:
            cover(born.pop(key), i, key)
    for key, i in born.items():
        cover(i, q, key)

    up = list(range(n + 1))
    size = [1] * (n + 1)
    tag = [0] * (n + 1)
    seen = [0] * (n + 1)
    undo = []

    def root(x):
        while up[x] != x:
            x = up[x]
        return x

    def solve(node, lo, hi):
        if lo >= q:
            return
        mark = len(undo)
        for a, b in tree[node]:
            x, y = root(a), root(b)
            if x == y:
                continue
            if size[x] < size[y]:
                x, y = y, x
            up[y] = x
            size[x] += size[y]
            seen[y] = tag[x]  # viz: join
            undo.append(y)
        if hi - lo == 1:
            kind, a, b = events[lo]
            if kind == 3:
                tag[root(a)] += b  # viz: send
        else:
            mid = (lo + hi) // 2
            solve(2 * node, lo, mid)
            solve(2 * node + 1, mid, hi)
        while len(undo) > mark:
            y = undo.pop()
            x = up[y]
            tag[y] += tag[x] - seen[y]  # viz: split
            size[x] -= size[y]
            up[y] = y

    solve(1, 0, size_t)
    return tag[1:]


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    events = [(int(data[i]), int(data[i + 1]), int(data[i + 2])) for i in range(2, 2 + 3 * q, 3)]
    print(*received_totals(n, events))


main()
