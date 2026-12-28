import sys
import numpy as np


def careful_fit(x, y, start, damp, tries):
    def look(p):
        with np.errstate(over="ignore", invalid="ignore"):
            r = p[2] + p[0] * np.exp(p[1] * x) - y
            return r, float(r @ r)

    p = np.array(start, dtype=np.float64)
    r, now = look(p)
    for _ in range(tries):
        e = np.exp(p[1] * x)
        J = np.stack([e, p[0] * x * e, np.ones_like(x)], axis=1)
        s = np.linalg.solve(J.T @ J + damp * np.eye(3), -(J.T @ r))
        left = r + J @ s
        q = now - float(left @ left)
        if q <= 1e-8 * (1 + now):
            break
        there = p + s
        r_new, new = look(there)
        if np.isfinite(new) and now - new >= 0.1 * q:
            p, r, now = there, r_new, new
            damp = max(damp / 3, 0.0001)
        else:
            if np.isfinite(new):
                p, r, now = there, r_new, new
            damp = 4 * damp
    return p, now, damp


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, tries, damp = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        start = np.array(data[at:at + 3], dtype=np.float64)
        at += 3
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        p, miss, last = careful_fit(x, y, start, damp, tries)
        print(" ".join("%.9f" % v for v in [*p, miss, last]))


main()
