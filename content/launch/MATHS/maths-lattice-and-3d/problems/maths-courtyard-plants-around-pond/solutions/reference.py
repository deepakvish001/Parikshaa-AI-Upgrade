import sys
from math import gcd


def count_plants(outer, pond):
    # outer and pond are lists of (x, y) corners in order. Return the number of plants.
    result = []
    for poly in (outer, pond):
        area2 = border = 0
        ax, ay = poly[-1]
        for bx, by in poly:
            area2 += ax * by - bx * ay
            border += gcd(abs(bx - ax), abs(by - ay))  # viz: side
            ax, ay = bx, by
        result.append((abs(area2), border))
    (big, wall), (small, edge) = result
    return (big - wall - small - edge) // 2


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    outer = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    start = 2 + 2 * n
    pond = [(data[start + 2 * i], data[start + 2 * i + 1]) for i in range(data[start - 1])]
    print(count_plants(outer, pond))


main()
