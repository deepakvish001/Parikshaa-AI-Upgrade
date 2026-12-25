import sys


def worst_loading(n, a, b, ops):
    # ops holds (kind, c, l, r, x), with c or x equal to 0 where unused. Return the triples of type 4.
    m1 = [0] * (4 * n)
    m2 = [0] * (4 * n)
    mt = [0] * (4 * n)
    tag = [None] * (4 * n)

    def build(node, lo, hi):
        if lo == hi:
            m1[node], m2[node], mt[node] = a[lo], b[lo], a[lo] + b[lo]
            return
        mid = (lo + hi) // 2
        build(2 * node, lo, mid)
        build(2 * node + 1, mid + 1, hi)
        pull(node)

    def pull(node):
        m1[node] = max(m1[2 * node], m1[2 * node + 1])
        m2[node] = max(m2[2 * node], m2[2 * node + 1])
        mt[node] = max(mt[2 * node], mt[2 * node + 1])

    def apply(node, t):
        s, d, u, e = t
        old = (m1[node], m2[node])
        total = mt[node] if s != u else 2 * old[s]
        m1[node] = old[s] + d
        m2[node] = old[u] + e
        mt[node] = total + d + e
        if tag[node] is None:
            tag[node] = t
        else:
            first = ((tag[node][0], tag[node][1]), (tag[node][2], tag[node][3]))
            tag[node] = (first[s][0], first[s][1] + d, first[u][0], first[u][1] + e)

    def push(node):
        if tag[node] is not None:
            apply(2 * node, tag[node])
            apply(2 * node + 1, tag[node])
            tag[node] = None

    def update(node, lo, hi, l, r, t):
        if l <= lo and hi <= r:
            apply(node, t)
            return
        push(node)
        mid = (lo + hi) // 2
        if l <= mid:
            update(2 * node, lo, mid, l, r, t)
        if r > mid:
            update(2 * node + 1, mid + 1, hi, l, r, t)
        pull(node)

    def query(node, lo, hi, l, r, best):
        if l <= lo and hi <= r:
            best[0] = max(best[0], m1[node])
            best[1] = max(best[1], m2[node])
            best[2] = max(best[2], mt[node])
            return
        push(node)
        mid = (lo + hi) // 2
        if l <= mid:
            query(2 * node, lo, mid, l, r, best)
        if r > mid:
            query(2 * node + 1, mid + 1, hi, l, r, best)

    build(1, 0, n - 1)
    out = []
    for kind, c, l, r, x in ops:
        if kind == 4:
            best = [-10**18] * 3
            query(1, 0, n - 1, l - 1, r - 1, best)
            out.append(tuple(best))
            continue
        if kind == 1:
            t = (0, x if c == 1 else 0, 1, x if c == 2 else 0)
        elif kind == 2:
            t = (1, 0, 0, 0)
        else:
            t = (1, 0, 1, 0) if c == 1 else (0, 0, 0, 0)
        update(1, 0, n - 1, l - 1, r - 1, t)  # viz: act
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    a = [next(data) for _ in range(n)]
    b = [next(data) for _ in range(n)]
    ops = []
    for _ in range(q):
        kind = next(data)
        c = next(data) if kind in (1, 3) else 0
        l, r = next(data), next(data)
        x = next(data) if kind == 1 else 0
        ops.append((kind, c, l, r, x))
    for row in worst_loading(n, a, b, ops):
        print(*row)


main()
