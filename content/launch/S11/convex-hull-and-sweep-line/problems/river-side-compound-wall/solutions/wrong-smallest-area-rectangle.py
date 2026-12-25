import sys
from math import hypot


def turn(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def hull_of(pts):
    pts = sorted(pts)
    out = []
    for seq in (pts, pts[::-1]):
        part = []
        for p in seq:
            while len(part) >= 2 and turn(part[-2], part[-1], p) <= 0:
                part.pop()
            part.append(p)
        out += part[:-1]
    return out


def shortest_wall(xs, ys):
    # Return the smallest total length of the three walls.
    h = hull_of(list(zip(xs, ys)))
    m = len(h)
    if m == 2:
        return hypot(h[1][0] - h[0][0], h[1][1] - h[0][1])
    best, smallest = float("inf"), float("inf")
    front = far = back = 1
    for i in range(m):
        ax, ay = h[i]
        ex, ey = h[(i + 1) % m][0] - ax, h[(i + 1) % m][1] - ay

        def along(k):
            return ex * (h[k % m][0] - ax) + ey * (h[k % m][1] - ay)

        def high(k):
            return ex * (h[k % m][1] - ay) - ey * (h[k % m][0] - ax)

        while along(front + 1) >= along(front):
            front += 1
        if i == 0:
            far = front
        while high(far + 1) >= high(far):
            far += 1
        if i == 0:
            back = far
        while along(back + 1) <= along(back):
            back += 1
        value = (along(front) - along(back) + 2 * high(far)) / hypot(ex, ey)
        area = (along(front) - along(back)) * high(far) / (ex * ex + ey * ey)
        if area < smallest:
            best, smallest = value, area  # viz: side
    return best


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    print("%.9f" % shortest_wall(data[1::2], data[2::2]))


main()
