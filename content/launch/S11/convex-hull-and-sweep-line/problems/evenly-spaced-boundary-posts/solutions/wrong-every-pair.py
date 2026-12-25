import sys
from math import gcd


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    pts = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    sides = set()
    for i in range(n):
        for j in range(i + 1, n):
            (ax, ay), (bx, by) = pts[i], pts[j]
            turn = [(bx - ax) * (y - ay) - (by - ay) * (x - ax) for x, y in pts]
            if min(turn) >= 0 or max(turn) <= 0:
                sides.add(tuple(sorted(pts[k] for k in range(n) if turn[k] == 0)))
    total = 0
    for side in sides:
        sx, sy = side[0]
        step = 0
        for x, y in side:
            step = gcd(step, gcd(x - sx, y - sy))
        full = gcd(side[-1][0] - sx, side[-1][1] - sy)
        total += full // step - (len(side) - 1)
    print(total)


main()
