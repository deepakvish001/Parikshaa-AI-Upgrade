import sys
from itertools import combinations


def cross(ax, ay, bx, by):
    return ax * by - ay * bx


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, X, Y = data[:3]
    pts = [(data[3 + 2 * i] - X, data[4 + 2 * i] - Y) for i in range(n)]
    if (0, 0) in pts:
        print(1)
        return
    for (a, b), (c, d) in combinations(pts, 2):
        if cross(a, b, c, d) == 0 and a * c + b * d < 0:
            print(2)
            return
    for p, q, r in combinations(pts, 3):
        s = [cross(*p, *q), cross(*q, *r), cross(*r, *p)]
        if all(v > 0 for v in s) or all(v < 0 for v in s):
            print(3)
            return
    print(-1)


main()
