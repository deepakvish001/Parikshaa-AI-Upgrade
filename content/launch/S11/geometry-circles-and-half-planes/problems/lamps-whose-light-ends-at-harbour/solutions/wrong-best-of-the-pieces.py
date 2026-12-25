import sys
import math
from bisect import bisect_left


def farthest_spots(lamps, nights):
    # lamps: points (x, y); nights: pairs (l, r), 1-indexed. Return one distance for each night.
    n = len(lamps)

    def chain(points, sign):
        out = []
        for p in points:
            if out and out[-1] == p:
                continue
            x, y = p
            while len(out) > 1:
                ox, oy = out[-2]
                ax, ay = out[-1]
                if sign * ((ax - ox) * (y - oy) - (ay - oy) * (x - ox)) > 0:
                    break
                out.pop()
            out.append(p)
        return out

    def slopes(points, sign):
        keys = []
        for (ax, ay), (bx, by) in zip(points, points[1:]):
            if bx > ax:
                keys.append(sign * (by - ay) / (bx - ax))
            else:
                keys.append(sign * float("inf"))
        return keys

    upper = [None] * n + [[tuple(p)] for p in lamps]
    lower = [None] * n + [[tuple(p)] for p in lamps]
    for i in range(n - 1, 0, -1):
        upper[i] = chain(sorted(upper[2 * i] + upper[2 * i + 1]), -1)
        lower[i] = chain(sorted(lower[2 * i] + lower[2 * i + 1]), 1)
    upper_keys = [None] + [slopes(upper[i], -1) for i in range(1, 2 * n)]
    lower_keys = [None] + [slopes(lower[i], 1) for i in range(1, 2 * n)]

    def support(nodes, vx, vy):
        # the point p of these nodes with the smallest vx * p.x + vy * p.y
        best_x = best_y = 0
        best = math.inf
        if vy:
            hulls, keys = (upper, upper_keys) if vy < 0 else (lower, lower_keys)
            t = -vx / abs(vy)
            for node in nodes:
                x, y = hulls[node][bisect_left(keys[node], t)]
                value = vx * x + vy * y
                if value < best:
                    best, best_x, best_y = value, x, y
        else:
            end = -1 if vx < 0 else 0
            for node in nodes:
                x, y = upper[node][end]
                value = vx * x
                if value < best:
                    best, best_x, best_y = value, x, y
        return best_x, best_y

    def gap(ax, ay, bx, by):
        dx, dy = bx - ax, by - ay
        length = dx * dx + dy * dy
        t = -(ax * dx + ay * dy)
        if t <= 0:
            return ax * ax + ay * ay
        if t >= length:
            return bx * bx + by * by
        c = ax * by - ay * bx
        return c * c / length

    def closest(nodes, start):
        ax, ay = start
        second = None
        while True:
            if second is None:
                if ax == 0 and ay == 0:
                    return 0.0
                wx, wy = support(nodes, ax, ay)  # viz: corner
                if wx * ax + wy * ay >= ax * ax + ay * ay:
                    return math.hypot(ax, ay)
                second = (wx, wy)
                continue
            bx, by = second
            dx, dy = bx - ax, by - ay
            length = dx * dx + dy * dy
            t = -(ax * dx + ay * dy)
            if t <= 0:
                second = None
                continue
            if t >= length:
                ax, ay, second = bx, by, None
                continue
            turn = ax * by - ay * bx
            if turn == 0:
                return 0.0
            nx, ny = (dy, -dx) if turn > 0 else (-dy, dx)
            height = abs(turn)
            wx, wy = support(nodes, nx, ny)  # viz: edge
            if nx * wx + ny * wy >= height:
                return height / math.sqrt(length)
            bw = bx * wy - by * wx
            wa = wx * ay - wy * ax
            if (turn > 0 and bw >= 0 and wa >= 0) or (turn < 0 and bw <= 0 and wa <= 0):
                return 0.0
            if gap(ax, ay, wx, wy) <= gap(bx, by, wx, wy):
                second = (wx, wy)
            else:
                ax, ay, second = bx, by, (wx, wy)

    answers = []
    for l, r in nights:
        nodes = []
        lo, hi = l - 1 + n, r + n
        while lo < hi:
            if lo & 1:
                nodes.append(lo)
                lo += 1
            if hi & 1:
                hi -= 1
                nodes.append(hi)
            lo >>= 1
            hi >>= 1
        answers.append(2 * min(closest([node], upper[node][0]) for node in nodes))
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    values = iter(data[2:])
    pairs = list(zip(values, values))
    print("\n".join("%.9f" % d for d in farthest_spots(pairs[:n], pairs[n:n + q])))


main()
