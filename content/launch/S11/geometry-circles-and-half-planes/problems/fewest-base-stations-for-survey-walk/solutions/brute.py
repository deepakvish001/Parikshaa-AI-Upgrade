import sys
from fractions import Fraction
from itertools import combinations


def fits(group, radius):
    group = sorted(set(group))
    if len(group) == 1:
        return True
    limit = Fraction(radius * radius)
    centres = []
    for a, b in combinations(group, 2):
        centres.append((Fraction(a[0] + b[0], 2), Fraction(a[1] + b[1], 2), a))
    for a, b, c in combinations(group, 3):
        d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]))
        if d == 0:
            continue
        sa, sb, sc = (p[0] * p[0] + p[1] * p[1] for p in (a, b, c))
        ux = Fraction(sa * (b[1] - c[1]) + sb * (c[1] - a[1]) + sc * (a[1] - b[1]), d)
        uy = Fraction(sa * (c[0] - b[0]) + sb * (a[0] - c[0]) + sc * (b[0] - a[0]), d)
        centres.append((ux, uy, a))
    for ux, uy, a in centres:
        r2 = (a[0] - ux) ** 2 + (a[1] - uy) ** 2
        if r2 <= limit and all((p[0] - ux) ** 2 + (p[1] - uy) ** 2 <= r2 for p in group):
            return True
    return False


def main():
    data = sys.stdin.read().split()
    n, radius = int(data[0]), int(data[1])
    pegs = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    best = [0] + [n] * n
    for end in range(1, n + 1):
        for start in range(end - 1, -1, -1):
            if not fits(pegs[start:end], radius):
                break
            best[end] = min(best[end], best[start] + 1)
    print(best[n])


main()
