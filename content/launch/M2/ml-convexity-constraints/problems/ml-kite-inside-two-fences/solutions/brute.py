import sys
import math


def length(v):
    return math.sqrt(sum(x * x for x in v))


def in_ball(p, c, r):
    if length([a - b for a, b in zip(p, c)]) <= r:
        return list(p)
    near, far = 0.0, 1.0
    for _ in range(200):
        mid = (near + far) / 2
        if length([mid * (a - b) for a, b in zip(p, c)]) <= r:
            near = mid
        else:
            far = mid
    return [b + near * (a - b) for a, b in zip(p, c)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n0, d, copies, r = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        lo, hi, c, step = [[float(v) for v in data[at + k * d:at + (k + 1) * d]] for k in range(4)]
        at += 4 * d
        rows = [[float(v) for v in data[at + k * d:at + (k + 1) * d]] for k in range(n0)]
        at += n0 * d
        box_sum = ball_sum = 0.0
        for k in range(copies):
            for row in rows:
                p = [v + k * s for v, s in zip(row, step)]
                box = [sorted(three)[1] for three in zip(lo, p, hi)]
                ball = in_ball(p, c, r)
                moves = [length([a - b for a, b in zip(p, z)]) for z in (box, ball)]
                box_sum += moves[0]
                ball_sum += moves[1]
                if k == 0:
                    print(" ".join("%.9f" % v for v in box + [moves[0]]))
                    print(" ".join("%.9f" % v for v in ball + [moves[1]]))
        print("%.9f %.9f" % (box_sum, ball_sum))


main()
