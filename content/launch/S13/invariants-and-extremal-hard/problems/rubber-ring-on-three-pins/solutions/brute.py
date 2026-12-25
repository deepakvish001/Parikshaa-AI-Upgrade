import sys
from itertools import combinations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[:2]
    pins = list(zip(data[2::2], data[3::2]))
    for p, q, r in combinations(range(n), 3):
        (ax, ay), (bx, by), (cx, cy) = pins[p], pins[q], pins[r]
        d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
        if d == 0:
            continue
        A, B, C = ax * ax + ay * ay, bx * bx + by * by, cx * cx + cy * cy
        # the centre is (ux / d, uy / d)
        ux = A * (by - cy) + B * (cy - ay) + C * (ay - by)
        uy = A * (cx - bx) + B * (ax - cx) + C * (bx - ax)
        size = (ax * d - ux) ** 2 + (ay * d - uy) ** 2
        inside = outside = 0
        for x, y in pins:
            far = (x * d - ux) ** 2 + (y * d - uy) ** 2
            inside += far < size
            outside += far > size
        if inside <= k and outside <= n - 3 - k:
            print(p + 1, q + 1, r + 1)
            return


main()
