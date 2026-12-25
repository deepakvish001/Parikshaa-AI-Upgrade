import sys
import math


def count_bells(ax, ay, bx, by):
    # Rope i runs from (ax[i], ay[i]) to (bx[i], by[i]). Return the number of bells.
    n = len(ax)
    ropes = [(ax[i], ay[i], bx[i] - ax[i], by[i] - ay[i]) for i in range(n)]
    ends = [((ax[i], ay[i]), (bx[i], by[i])) for i in range(n)]
    bells = set()
    for i in range(n):
        px, py, rx, ry = ropes[i]
        for j in range(i):
            qx, qy, sx, sy = ropes[j]
            den = rx * sy - ry * sx
            if den == 0:
                for end in ends[i]:
                    if end in ends[j]:
                        bells.add((round(float(end[0]), 6), round(float(end[1]), 6), 1))
                continue
            t = (qx - px) * sy - (qy - py) * sx
            u = (qx - px) * ry - (qy - py) * rx
            if den < 0:
                den, t, u = -den, -t, -u
            if 0 <= t <= den and 0 <= u <= den:
                top_x = px * den + rx * t
                top_y = py * den + ry * t
                g = math.gcd(top_x, top_y, den)
                bells.add((round(top_x / den, 6), round(top_y / den, 6), 1))
    return len(bells)


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(count_bells(d[1::4], d[2::4], d[3::4], d[4::4]))


main()
