import sys
from fractions import Fraction


def common(r, s):
    ax, ay, bx, by = r
    cx, cy, dx, dy = s
    den = (bx - ax) * (dy - cy) - (by - ay) * (dx - cx)
    if den == 0:
        for p in ((ax, ay), (bx, by)):
            if p in ((cx, cy), (dx, dy)):
                return (Fraction(p[0]), Fraction(p[1]))
        return None
    t = Fraction((cx - ax) * (dy - cy) - (cy - ay) * (dx - cx), den)
    u = Fraction((cx - ax) * (by - ay) - (cy - ay) * (bx - ax), den)
    if 0 <= t <= 1 and 0 <= u <= 1:
        return (ax + t * (bx - ax), ay + t * (by - ay))
    return None


def main():
    d = list(map(int, sys.stdin.read().split()))
    ropes = [d[1 + 4 * i : 5 + 4 * i] for i in range(d[0])]
    bells = []
    for i in range(len(ropes)):
        for j in range(i):
            p = common(ropes[i], ropes[j])
            if p is not None and p not in bells:
                bells.append(p)
    print(len(bells))


main()
