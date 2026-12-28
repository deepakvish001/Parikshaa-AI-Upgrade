import sys
import numpy as np


def tune_ropes(slope, x, probe, steps, tol):
    x = x.copy()
    H = np.eye(len(x))
    g = slope(x)
    for _ in range(steps):
        if np.sqrt(g @ g) <= tol:
            break
        p = -(H @ g)
        Ap = slope(x + p) - g
        bend = p @ Ap
        good = bend > 1e-9 * (p @ p)
        step = -(g @ p) / bend if good else 1.0
        s, y = step * p, step * Ap
        x = x + s
        g = g + y
        if s @ y != 0:
            sy = s @ y
            Hy = H @ y
            H += np.outer(s, s) * ((sy + y @ Hy) / sy ** 2)
            H -= (np.outer(s, Hy) + np.outer(Hy, s)) / sy
    return x, H @ probe


def hide(A, b, limit):
    calls = [0]

    def slope(x):
        calls[0] += 1
        if calls[0] > limit:
            print("Too many readings")
            sys.exit(0)
        return A @ x - b

    return slope


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, steps, tol = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        M = np.array(data[at:at + (d + 3) * d], dtype=np.float64).reshape(d + 3, d)
        at += (d + 3) * d
        slope = hide(M[:d], M[d], steps + 1)
        for w in tune_ropes(slope, M[d + 1].copy(), M[d + 2].copy(), steps, tol):
            print(" ".join("%.9f" % v for v in [*w[:6], np.sqrt(w @ w)]))


main()
