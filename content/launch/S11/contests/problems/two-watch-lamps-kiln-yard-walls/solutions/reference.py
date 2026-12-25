import sys


def lit_sides(n, xs, ys, a, b, c, d):
    # corners counter-clockwise, lamps at (a, b) and (c, d). Return (lit by one or more, lit by both).
    # (ox, oy) is three times a point inside the yard
    i, j = n // 3, 2 * n // 3
    ox = xs[0] + xs[i] + xs[j]
    oy = ys[0] + ys[i] + ys[j]
    bx, by = 3 * xs[0] - ox, 3 * ys[0] - oy

    def lit(e, x, y):
        f = e + 1 if e + 1 < n else 0
        return (xs[f] - xs[e]) * (y - ys[e]) - (ys[f] - ys[e]) * (x - xs[e]) < 0

    def half(x, y):
        s = bx * y - by * x
        return 0 if s > 0 or (s == 0 and bx * x + by * y > 0) else 1

    def slice_of(dx, dy):
        h = half(dx, dy)
        low, high = 0, n - 1
        while low < high:
            m = (low + high + 1) // 2
            x, y = 3 * xs[m] - ox, 3 * ys[m] - oy
            g = half(x, y)
            if g < h or (g == h and x * dy - y * dx >= 0):
                low = m
            else:
                high = m - 1
        return low

    def stretch(x, y):
        dx, dy = 3 * x - ox, 3 * y - oy
        if dx == 0 and dy == 0:
            return 0, 0
        inside = slice_of(dx, dy)
        if not lit(inside, x, y):
            return 0, 0
        dark = slice_of(-dx, -dy)
        low, high = 0, (inside - dark) % n
        while high - low > 1:
            m = (low + high) // 2
            if lit((dark + m) % n, x, y):
                high = m
            else:
                low = m
        start = (dark + high) % n
        low, high = 0, (dark - inside) % n
        while high - low > 1:
            m = (low + high) // 2
            if lit((inside + m) % n, x, y):
                low = m
            else:
                high = m
        return start, (inside + high - start) % n

    s1, l1 = stretch(a, b)
    s2, l2 = stretch(c, d)
    gap = (s2 - s1) % n
    both = max(0, min(l1, gap + l2) - gap) + max(0, min(l1, gap + l2 - n))
    return l1 + l2 - both, both  # viz: night


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    xs = d[2:2 + 2 * n:2]
    ys = d[3:2 + 2 * n:2]
    at = 2 + 2 * n
    out = []
    for _ in range(q):
        out.append("%d %d" % lit_sides(n, xs, ys, *d[at:at + 4]))
        at += 4
    print("\n".join(out))


main()
