import sys
import numpy as np


def flip_radius(W, b, x, y):
    k = len(b)
    v = W - W[y]
    need = b[y] - b - v @ x
    room = np.where(v > 0, 255 - x, x)
    a = np.abs(v)
    order = np.argsort(room, axis=1, kind="stable")
    room = np.take_along_axis(room, order, axis=1)
    a = np.take_along_axis(a, order, axis=1)
    spent = np.cumsum(a * room, axis=1)
    slope = a.sum(axis=1, keepdims=True) - np.cumsum(a, axis=1) + a
    reach = spent + room * (slope - a)
    rows = np.arange(k)
    can = need <= reach[:, -1]
    bend = np.argmax(reach >= need[:, None], axis=1)
    top = need - (spent - a * room)[rows, bend]
    low = np.maximum(slope[rows, bend], 1)
    radii = np.where(can, np.where(need > 0, top / low, 0.0), -1.0)
    steps = np.where(need > 0, -(-top // low), 0)
    radii[y] = 0.0
    can[y] = False
    if not can.any():
        return radii, -1.0, -1.0
    second = np.argmin(np.where(rows == y, np.iinfo(np.int64).max, need))
    best = radii[second]
    whole = steps[second] if best >= 0 else -1.0
    return radii, best, whole


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        k, d, y = (int(q) for q in data[at:at + 3])
        at += 3
        x = data[at:at + d].copy()
        at += d
        table = data[at:at + k * (d + 1)].reshape(k, d + 1)
        at += k * (d + 1)
        radii, best, whole = flip_radius(table[:, :d].copy(), table[:, d].copy(), x, y)
        print(" ".join("%.6f" % q for q in radii))
        print("%.6f %.6f" % (best, whole))


main()
