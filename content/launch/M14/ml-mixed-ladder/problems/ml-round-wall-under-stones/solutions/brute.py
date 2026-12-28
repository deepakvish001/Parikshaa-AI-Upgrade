import sys
import math
from fractions import Fraction


def solve3(rows):
    for i in range(3):
        j = next(j for j in range(i, 3) if rows[j][i] != 0)
        rows[i], rows[j] = rows[j], rows[i]
        rows[i] = [v / rows[i][i] for v in rows[i]]
        for j in range(3):
            if j != i:
                rows[j] = [v - rows[j][i] * w for v, w in zip(rows[j], rows[i])]
    return [row[3] for row in rows]


def find_wall(stones, triples, slack, widest):
    best = []
    for i, j, k in triples:
        ox, oy = stones[i]
        ux, uy = stones[j][0] - ox, stones[j][1] - oy
        vx, vy = stones[k][0] - ox, stones[k][1] - oy
        cross = 2 * (ux * vy - uy * vx)
        if cross == 0:
            continue
        uu, vv = ux * ux + uy * uy, vx * vx + vy * vy
        cx, cy = (uu * vy - vv * uy) / cross, (vv * ux - uu * vx) / cross
        r = math.hypot(cx, cy)
        if r > widest:
            continue
        near = [s for s in stones if abs(math.hypot(s[0] - ox - cx, s[1] - oy - cy) - r) <= slack]
        if len(near) > len(best):
            best = near
    if not best:
        return 0, 0, 0, 0
    ox, oy = best[0]
    rows = [[Fraction(0)] * 4 for _ in range(3)]
    for x, y in best:
        x, y = x - ox, y - oy
        term = [x, y, 1, x * x + y * y]
        for p in range(3):
            for q in range(4):
                rows[p][q] += term[p] * term[q]
    a, b, q = solve3(rows)
    a, b = a / 2, b / 2
    return float(a + ox), float(b + oy), math.sqrt(q + a * a + b * b), len(best)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, slack, widest = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        stones = [(int(data[at + 2 * i]), int(data[at + 2 * i + 1])) for i in range(n)]
        at += 2 * n
        triples = [tuple(int(v) for v in data[at + 3 * i:at + 3 * i + 3]) for i in range(m)]
        at += 3 * m
        print("%.6f %.6f %.6f %d" % find_wall(stones, triples, slack, widest))


main()
