import sys
from fractions import Fraction


def side(l, x, y):
    s = l[0] * x + l[1] * y + l[2]
    return (s > 0) - (s < 0)


def bends(l, units, lines):
    # a point of l away from all other lines, then a step to each side that crosses nothing else
    u, v, w = l
    size = u * u + v * v
    others = [z for z in lines if z != l]
    s = 0
    while True:
        s += 1
        x, y = -u * w / size - v * s, -v * w / size + u * s
        if all(side(z, x, y) for z in others):
            break
    e = Fraction(1)
    while any(side(z, x + e * u, y + e * v) != side(z, x, y) or side(z, x - e * u, y - e * v) != side(z, x, y) for z in others):
        e /= 2
    f = lambda p, q: sum(c * max(0, a * p + b * q + d) for a, b, d, c in units)
    return f(x + e * u, y + e * v) + f(x - e * u, y - e * v) != 2 * f(x, y)


def main():
    data = [int(q) for q in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n = data[at]
        at += 1
        units = [tuple(data[at + 4 * j:at + 4 * j + 4]) for j in range(n)]
        at += 4 * n
        lines = set()
        for u, v, b, c in units:
            if v:
                lines.add((Fraction(u, v), Fraction(1), Fraction(b, v)))
            elif u:
                lines.add((Fraction(1), Fraction(0), Fraction(b, u)))
        kept = [l for l in lines if bends(l, units, lines)]
        corners = set()
        for i, p in enumerate(kept):
            for q in kept[:i]:
                d = p[0] * q[1] - p[1] * q[0]
                if d:
                    corners.add(((p[1] * q[2] - p[2] * q[1]) / d, (p[2] * q[0] - p[0] * q[2]) / d))
        walls = sorted({x for x, y in corners} | {-l[2] for l in kept if l[1] == 0})
        if walls:
            spots = [walls[0] - 1] + [(p + q) / 2 for p, q in zip(walls, walls[1:])] + [walls[-1] + 1]
        else:
            spots = [Fraction(0)]
        seen = set()
        for x in spots:
            ys = sorted(-l[0] * x - l[2] for l in kept if l[1])
            tries = [ys[0] - 1] + [(p + q) / 2 for p, q in zip(ys, ys[1:])] + [ys[-1] + 1] if ys else [Fraction(0)]
            for y in tries:
                seen.add(tuple(side(l, x, y) for l in kept))
        print(len(kept), len(corners), len(seen))


main()
