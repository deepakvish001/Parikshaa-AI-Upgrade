import sys


def due_bills(n, power, ops):
    # ops holds (1, l, r, v), (2, c), (3, h) or (4, l, r). Return the amounts of type 4.
    base = [0] * (4 * n)
    load = [0] * (4 * n)
    tag = [None] * (4 * n)

    def build(node, lo, hi):
        if lo == hi:
            load[node] = power[lo]
            return
        mid = (lo + hi) // 2
        build(2 * node, lo, mid)
        build(2 * node + 1, mid + 1, hi)
        load[node] = load[2 * node] + load[2 * node + 1]

    # A tag (k, a, b, m, s) turns one feeder's (base, power) into (k*base + a*power + b, m*power + s).
    def apply(node, size, t):
        k, a, b, m, s = t
        base[node] = k * base[node] + a * load[node] + b * size
        load[node] = m * load[node] + s * size
        if tag[node] is None:
            tag[node] = t
        else:
            k0, a0, b0, m0, s0 = tag[node]
            tag[node] = (k * k0, k * a0 + a * m0, k * b0 + a * s0 + b, m * m0, m * s0 + s)

    def update(node, lo, hi, l, r, t):
        if l <= lo and hi <= r:
            apply(node, hi - lo + 1, t)
            return 0
        mid = (lo + hi) // 2
        if tag[node] is not None:
            apply(2 * node, mid - lo + 1, tag[node])
            apply(2 * node + 1, hi - mid, tag[node])
            tag[node] = None
        if l <= mid:
            update(2 * node, lo, mid, l, r, t)
        if r > mid:
            update(2 * node + 1, mid + 1, hi, l, r, t)
        base[node] = base[2 * node] + base[2 * node + 1]
        load[node] = load[2 * node] + load[2 * node + 1]

    def query(node, lo, hi, l, r, paid):
        if l <= lo and hi <= r:
            return base[node] + load[node] * paid
        mid = (lo + hi) // 2
        if tag[node] is not None:
            apply(2 * node, mid - lo + 1, tag[node])
            apply(2 * node + 1, hi - mid, tag[node])
            tag[node] = None
        res = 0
        if l <= mid:
            res = query(2 * node, lo, mid, l, r, paid)
        if r > mid:
            res += query(2 * node + 1, mid + 1, hi, l, r, paid)
        return res

    build(1, 0, n - 1)
    tariff, paid = 1, 0
    out = []
    for op in ops:
        kind = op[0]
        if kind == 1:
            v = op[3]
            update(1, 0, n - 1, op[1] - 1, op[2] - 1, (1, paid, -v * paid, 0, v))
        elif kind == 2:
            tariff = op[1]
        elif kind == 3:
            paid += tariff * op[1]  # viz: hours
        else:
            out.append(query(1, 0, n - 1, op[1] - 1, op[2] - 1, paid))  # viz: collect
            update(1, 0, n - 1, op[1] - 1, op[2] - 1, (0, -paid, 0, 1, 0))
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    power = [next(data) for _ in range(n)]
    size = {1: 3, 2: 1, 3: 1, 4: 2}
    ops = []
    for _ in range(q):
        kind = next(data)
        ops.append((kind, *[next(data) for _ in range(size[kind])]))
    print(*due_bills(n, power, ops), sep="\n")


main()
