import sys
import numpy as np


def widest_lane(tea, toy):
    A, B = corners(tea), corners(toy)
    near1 = closest(A, B)
    near2 = closest(B, A)
    if near1[0] <= near2[0]:
        a, b = near1[1], near1[2]
    else:
        a, b = -near2[1], -near2[2]
    side_tea = tea[:, 0] * a + tea[:, 1] * b
    side_toy = toy[:, 0] * a + toy[:, 1] * b
    low, high = int(side_tea.min()), int(side_toy.max())
    if a == b == 0:
        return 0.0, 0.0, 0.0, 0.0, 0
    low, high = max(low, high), min(low, high)
    size = np.sqrt(a * a + b * b)
    touch = int((side_tea == low).sum() + (side_toy == high).sum())
    return (low - high) / size, a / size, b / size, (low + high) / 2 / size, touch


def corners(points):
    """The corners of the tight rope around the points, in order."""
    ps = sorted(set(map(tuple, points.tolist())))
    if len(ps) < 3:
        return np.array(ps, dtype=np.int64)
    halves = []
    for row in (ps, ps[::-1]):
        half = []
        for x, y in row:
            while len(half) > 1:
                (x1, y1), (x2, y2) = half[-2], half[-1]
                if (x2 - x1) * (y - y1) - (y2 - y1) * (x - x1) > 0:
                    break
                half.pop()
            half.append((x, y))
        halves += half[:-1]
    return np.array(halves, dtype=np.int64)


def closest(P, Q):
    """Smallest squared distance of a corner of P to a side of Q, and the whole-number way from Q to P."""
    side = np.roll(Q, -1, axis=0) - Q
    size = (side * side).sum(axis=1)
    dx = P[:, 0][:, None] - Q[:, 0]
    dy = P[:, 1][:, None] - Q[:, 1]
    along = dx * side[:, 0] + dy * side[:, 1]
    part = np.clip(along / np.maximum(size, 1), 0, 1)
    far = (dx - part * side[:, 0]) ** 2 + (dy - part * side[:, 1]) ** 2
    i, j = np.unravel_index(int(np.argmin(far)), far.shape)
    x, y, sx, sy = int(dx[i, j]), int(dy[i, j]), int(side[j, 0]), int(side[j, 1])
    if along[i, j] <= 0:
        return far[i, j], x, y
    if along[i, j] >= size[j]:
        return far[i, j], x - sx, y - sy
    if -sy * x + sx * y < 0:
        sx, sy = -sx, -sy
    return far[i, j], -sy, sx


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        m, k = int(data[at]), int(data[at + 1])
        at += 2
        tea = data[at:at + 2 * m].reshape(m, 2).copy()
        at += 2 * m
        toy = data[at:at + 2 * k].reshape(k, 2).copy()
        at += 2 * k
        width, a, b, c, touch = widest_lane(tea, toy)
        print("%.9f %.9f %.9f %.9f %d" % (width + 0.0, a + 0.0, b + 0.0, c + 0.0, touch))


main()
