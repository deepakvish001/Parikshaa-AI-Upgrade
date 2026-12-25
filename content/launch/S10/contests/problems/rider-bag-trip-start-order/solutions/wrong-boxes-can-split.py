import sys


def trip_starts(n, cap, w, queries):
    # queries: (1, i, x) or (2, l, t), with 1-based i and l. Return the answers of kind 2.
    size = 1
    while size < n:
        size *= 2

    # table[e] = 16 * new trips + exit load, when the block is entered with load e
    def leaf(x):
        return [e + x if e + x <= cap else 16 + x for e in range(cap + 1)]

    def join(a, b):
        return [b[v & 15] + (v & ~15) for v in a]

    tree = [list(range(cap + 1))] * (2 * size)
    for i in range(n):
        tree[size + i] = leaf(w[i])
    for p in range(size - 1, 0, -1):
        tree[p] = join(tree[2 * p], tree[2 * p + 1])

    def change(i, x):
        p = size + i
        tree[p] = leaf(x)
        p //= 2
        while p:
            tree[p] = join(tree[2 * p], tree[2 * p + 1])
            p //= 2

    def find(l, t):
        need = t - 1
        if need == 0:
            return l + 1
        p, load = l + size, 0
        while True:
            while p % 2 == 0:
                p //= 2
            v = tree[p][load]  # viz: node
            if v >> 4 >= need:
                while p < size:
                    p *= 2
                    v = tree[p][load]
                    if v >> 4 < need:
                        need -= v >> 4
                        load = v & 15
                        p += 1
                return p - size + 1
            need -= v >> 4
            load = v & 15
            p += 1
            if p & (p - 1) == 0:
                return -1

    def find(l, t):
        total = 0
        for i in range(l, n):
            total += w[i]
            if total > (t - 1) * cap:
                return i + 1
        return -1

    out = []
    for kind, a, b in queries:
        if kind == 1:
            change(a - 1, b)
            w[a - 1] = b
        else:
            out.append(find(a - 1, b))
    return out


def main():
    data = sys.stdin.read().split()
    n, cap, q = int(data[0]), int(data[1]), int(data[2])
    w = [int(v) for v in data[3:3 + n]]
    rest = [int(v) for v in data[3 + n:]]
    queries = [tuple(rest[3 * i:3 * i + 3]) for i in range(q)]
    print("\n".join(map(str, trip_starts(n, cap, w, queries))))


main()
