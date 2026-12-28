import sys
import numpy as np


def newton_passes(X, y, lam, start, steps):
    A = np.hstack([np.ones((len(X), 1)), X])
    side = np.where(y == 1, 1.0, -1.0)

    def value(v):
        return np.logaddexp(0, -side * (A @ v)).sum() + lam / 2 * (v @ v)

    v = start.copy()
    now = value(v)
    values = np.zeros(steps)
    for k in range(steps):
        z = A @ v
        p = np.exp(-np.logaddexp(0, -z))
        q = np.exp(-np.logaddexp(0, z))
        pull = A.T @ np.where(y == 1, -q, p) + lam * v
        bend = (A.T * (p * q)) @ A + lam * np.eye(len(v))
        r = 1 / (1 + np.exp(-z))
        s = r * (1 - r)
        goal = z + (y - r) / s
        step = v - np.linalg.solve(bend, A.T @ (s * goal))
        while value(v - step) > now + 1e-6:
            step = step / 2
        v = v - step
        now = value(v)
        values[k] = now
    return values, v


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, steps, lam = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        start = np.array(data[at:at + d + 1], dtype=np.float64)
        at += d + 1
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        values, v = newton_passes(table[:, :d], table[:, d].astype(np.int64), lam, start, steps)
        print(" ".join("%.9f" % x for x in values))
        print(" ".join("%.9f" % x for x in v))


main()
