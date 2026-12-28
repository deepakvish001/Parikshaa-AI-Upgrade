import sys
import numpy as np


def snap_scans(evening, morning, keep, rounds):
    R, t = np.eye(3), np.zeros(3)
    middle = morning.mean(axis=0)
    around = morning - middle
    size = (around ** 2).sum(axis=1)
    old_i = old_j = None
    fits = 0
    while fits < rounds:
        now = evening @ R.T + t
        partner = (size - 2 * (now - middle) @ around.T).argmin(axis=1)
        gap = ((now - morning[partner]) ** 2).sum(axis=1)
        i = np.sort(np.argsort(gap, kind="stable")[:keep])
        j = partner[i]
        if fits and np.array_equal(i, old_i) and np.array_equal(j, old_j):
            break
        old_i, old_j = i, j
        p, q = now[i], morning[j]
        a, b = p.mean(axis=0), q.mean(axis=0)
        U, S, Vt = np.linalg.svd((p - a).T @ (q - b))
        flip = np.array([1.0, 1.0, np.sign(np.linalg.det(U) * np.linalg.det(Vt))])
        turn = (Vt.T * flip) @ U.T
        R = turn @ R
        t = t + b - turn @ a
        p = evening[i]
        fits += 1
    error = np.sqrt(((p @ R.T + t - q) ** 2).sum() / keep)
    return R, t, fits, error


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, keep, rounds = [int(x) for x in data[at:at + 4]]
        at += 4
        rows = np.array(data[at:at + 3 * (n + m)], dtype=np.float64).reshape(n + m, 3)
        at += 3 * (n + m)
        R, t, fits, error = snap_scans(rows[:n].copy(), rows[n:].copy(), keep, rounds)
        print(" ".join("%.6f" % x for x in np.round(R, 9).ravel() + 0.0))
        print(" ".join("%.6f" % x for x in np.round(t, 9) + 0.0))
        print("%d %.6f" % (fits, error))


main()
