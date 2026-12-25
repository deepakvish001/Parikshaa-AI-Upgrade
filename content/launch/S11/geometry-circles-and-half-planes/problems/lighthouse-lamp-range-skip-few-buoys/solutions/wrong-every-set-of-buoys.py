import sys
import math
from itertools import combinations


def smallest(points):
    points = list(set(points))
    if len(points) == 1:
        return 0.0
    centres = []
    for a, b in combinations(points, 2):
        centres.append(((a[0] + b[0]) / 2, (a[1] + b[1]) / 2))
    for a, b, c in combinations(points, 3):
        d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]))
        if d == 0:
            continue
        sa, sb, sc = (p[0] * p[0] + p[1] * p[1] for p in (a, b, c))
        ux = (sa * (b[1] - c[1]) + sb * (c[1] - a[1]) + sc * (a[1] - b[1])) / d
        uy = (sa * (c[0] - b[0]) + sb * (a[0] - c[0]) + sc * (b[0] - a[0])) / d
        centres.append((ux, uy))
    return min(max(math.hypot(x - ux, y - uy) for x, y in points) for ux, uy in centres)


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    buoys = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    best = min(smallest(list(kept)) for kept in combinations(buoys, n - k))
    print("%.9f" % best)


main()
