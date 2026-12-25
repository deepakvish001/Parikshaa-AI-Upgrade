import sys
from math import gcd


def turn(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def chain(pts):
    out = []
    for p in pts:
        while len(out) >= 2 and turn(out[-2], out[-1], p) < 0:
            out.pop()
        out.append(p)
    return out


def posts_to_add(xs, ys):
    # Return the smallest number of new posts.
    pts = sorted(zip(xs, ys))
    paths = [chain(pts)]
    if any(turn(pts[0], pts[-1], p) != 0 for p in pts):
        paths.append(chain(pts[::-1]))
    total = 0
    for path in paths:
        start, step, inner = path[0], 0, 0
        for i in range(1, len(path)):
            p = path[i]
            back = path[i - 1]
            near = gcd(p[0] - back[0], p[1] - back[1])
            step = near if step == 0 else min(step, near)
            if i + 1 < len(path) and turn(start, p, path[i + 1]) == 0:
                inner += 1
                continue
            full = gcd(p[0] - start[0], p[1] - start[1])
            total += max(0, full // step - 1 - inner)  # viz: side
            start, step, inner = p, 0, 0
    return total


def main():
    data = sys.stdin.read().split()
    xs = [int(v) for v in data[1::2]]
    ys = [int(v) for v in data[2::2]]
    print(posts_to_add(xs, ys))


main()
