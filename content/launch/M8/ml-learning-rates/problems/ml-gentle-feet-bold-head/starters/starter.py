import sys
import numpy as np


def tune_layers(weights, goals, steps, base, fade, decay, keep, cap):
    return [w.copy() for w in weights]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, steps = int(data[at]), int(data[at + 1])
        base, fade, decay, keep, cap = [float(v) for v in data[at + 2:at + 7]]
        at += 7
        weights, goals = [], []
        for _ in range(m):
            axes = int(data[at])
            shape = tuple(int(v) for v in data[at + 1:at + 1 + axes])
            at += 1 + axes
            size = int(np.prod(shape))
            weights.append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
            goals.append(np.array(data[at + size:at + 2 * size], dtype=np.float64).reshape(shape))
            at += 2 * size
        before = [a.copy() for a in weights + goals]
        result = tune_layers(weights, goals, steps, base, fade, decay, keep, cap)
        if any(not np.array_equal(a, b) for a, b in zip(before, weights + goals)):
            print("input changed")
        for w, goal in zip(result, before[m:]):
            gap = w - goal
            print("%.9f %.9f %.9f" % (np.sqrt(np.sum(w * w)), np.sqrt(np.sum(gap * gap)), w.reshape(-1)[-1]))


main()
