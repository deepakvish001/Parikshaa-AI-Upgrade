import sys
from bisect import bisect_left, bisect_right


def closest_clash(n, k, f, parent):
    # f[1..n] are the frequencies and parent[2..n] the parents. Return the list of values for modules 1..n.
    vals = sorted(set(f[1:]))
    size = 1
    while size < len(vals):
        size *= 2
    depth = [0] * (n + 1)
    for v in range(2, n + 1):
        depth[v] = depth[parent[v]] + 1
    none = 10 ** 9
    leaf = [0] * (n + 1)
    lo = [0] * (n + 1)
    hi = [0] * (n + 1)
    for v in range(1, n + 1):
        leaf[v] = size + bisect_left(vals, f[v])
        lo[v] = size + bisect_left(vals, f[v] - k)
        hi[v] = size + bisect_right(vals, f[v] + k)

    def query(tree, x):
        get = tree.get
        l, r, found = lo[x], hi[x], none
        while l < r:
            if l & 1:
                d = get(l, none)
                if d < found:
                    found = d
                l += 1
            if r & 1:
                r -= 1
                d = get(r, none)
                if d < found:
                    found = d
            l >>= 1
            r >>= 1
        return found

    def insert(tree, x):
        i, d = leaf[x], depth[x]
        while i and tree.get(i, none) > d:
            tree[i] = d
            i >>= 1

    best = [none] * (n + 1)
    trees = [{} for _ in range(n + 1)]
    items = [[] for _ in range(n + 1)]
    for v in range(n, 0, -1):
        found = query(trees[v], v)
        if found < none and found - depth[v] < best[v]:
            best[v] = found - depth[v]
        insert(trees[v], v)
        items[v].append(v)
        p = parent[v]
        if not p:
            continue
        big, small = items[p], items[v]
        if len(big) < len(small):
            big, small = small, big
            trees[p], trees[v] = trees[v], trees[p]
        tree = trees[p]
        value = min(best[p], best[v])
        for x in small:
            found = query(tree, x)
            if found < none and depth[x] + found - 2 * depth[p] < value:
                value = depth[x] + found - 2 * depth[p]
        for x in small:
            insert(tree, x)
        best[p] = value  # viz: merge
        big.extend(small)
        items[p] = big
        items[v] = None
        trees[v] = None
    return [b if b < none else -1 for b in best[1:]]


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    f = [0] + [int(x) for x in data[2:n + 2]]
    parent = [0, 0] + [int(x) for x in data[n + 2:]]
    print(*closest_clash(n, k, f, parent))


main()
