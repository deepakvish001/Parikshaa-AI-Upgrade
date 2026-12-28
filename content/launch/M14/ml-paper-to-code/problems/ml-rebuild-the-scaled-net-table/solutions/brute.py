import sys
from fractions import Fraction


def multiples(z, unit, rule):
    if rule == 2:
        v = unit
        while v < z:
            v += unit
        return v
    low = 0
    while low + unit <= z:
        low += unit
    if rule == 3:
        return max(unit, low)
    near = low + unit if z - low >= low + unit - z else low
    near = max(unit, near)
    if rule == 1 and near < Fraction(9, 10) * z:
        near += unit
    return near


def whole(z, rule):
    low = z.numerator // z.denominator
    if rule == 0:
        return low if low == z else low + 1
    if rule == 1 and z - low >= Fraction(1, 2):
        low += 1
    return max(1, low)


def layers(first, stages, last, w, d, unit, wr, dr):
    """Every convolution as (kernel, stride, in, out, groups)."""
    def wide(c):
        return multiples(Fraction(w * c, 100), unit, wr)
    rows = [(3, 2, 3, wide(first), 1)]
    widths, depths = [wide(first)], []
    for k, s, e, c, r in stages:
        repeat = whole(Fraction(d * r, 100), dr)
        depths.append(repeat)
        out = wide(c)
        for i in range(repeat):
            have = rows[-1][3]
            mid = have * e
            if e != 1:
                rows.append((1, 1, have, mid, 1))
            rows.append((k, s if i == 0 else 1, mid, mid, mid))
            rows.append((1, 1, mid, out, 1))
        widths.append(out)
    rows.append((1, 1, rows[-1][3], wide(last), 1))
    return rows, widths + [wide(last)], depths


def total(rows, classes, side):
    params = work = 0
    for k, s, a, b, g in rows:
        side = side // s + (1 if side % s else 0)
        weights = k * k * a // g * b
        params += weights + 2 * b
        work += weights * side * side
    a = rows[-1][3]
    return params + a * classes + classes, work + a * classes


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    data.reverse()

    def take(count):
        return [data.pop() for _ in range(count)]

    for _ in range(take(1)[0]):
        n, first, last, classes, unit = take(5)
        stages = [take(5) for _ in range(n)]
        table = [take(5) for _ in range(take(1)[0])]
        asked = [take(3) for _ in range(take(1)[0])]
        fits = []
        for wr in range(4):
            for dr in range(3):
                if all(total(layers(first, stages, last, w, d, unit, wr, dr)[0], classes, side) == (p, f) for w, d, side, p, f in table):
                    fits.append((wr, dr))
        assert len(fits) == 1
        wr, dr = fits[0]
        print(wr, dr)
        for w, d, side in asked:
            rows, widths, depths = layers(first, stages, last, w, d, unit, wr, dr)
            print(*widths, *depths)
            print(*total(rows, classes, side))


main()
