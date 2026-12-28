import sys
import numpy as np


def settle(v, c, C, y, B):
    a = push_to(v, c, C, y, 0.0)
    if a.sum() > B + 1e-9:
        a = np.zeros(len(v))
        for side in (y > 0, y < 0):
            a[side] = push_to(v[side], c[side], C[side], np.ones(int(side.sum())), B / 2)
    return a


def push_to(v, c, C, y, target):
    """The amounts v - u y / c, cut to 0..C, with the u that makes the sum of y times amount equal to target."""
    if len(v) == 0:
        return v.copy()
    ends = np.concatenate((c * y * v, c * y * (v - C)))
    first = np.minimum(ends[:len(v)], ends[len(v):])
    last = np.maximum(ends[:len(v)], ends[len(v):])
    at = np.concatenate((first, last))
    turn = np.concatenate((-1 / c, 1 / c))
    order = np.argsort(at, kind="stable")
    at, slope = at[order], np.cumsum(turn[order])
    value = C[y > 0].sum() + np.concatenate(([0.0], np.cumsum(slope[:-1] * np.diff(at))))
    reached = value <= target + 1e-9
    k = int(np.argmax(reached)) if reached.any() else len(at) - 1
    u = at[k]
    if k > 0 and value[k] < target:
        u = at[k - 1] + (target - value[k - 1]) / slope[k - 1]
    u = (y @ v - target) / (1 / c).sum() if len(v) else 0.0
    return np.clip(v - u * y / c, 0, C)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, B = int(data[at]), float(data[at + 1])
        at += 2
        table = np.array(data[at:at + 4 * n], dtype=np.float64).reshape(n, 4)
        at += 4 * n
        a = settle(table[:, 0].copy(), table[:, 1].copy(), table[:, 2].copy(), table[:, 3].copy(), B)
        print(" ".join("%.9f" % (x + 0.0) for x in a))


main()
