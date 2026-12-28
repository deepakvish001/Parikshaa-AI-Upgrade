import sys
import numpy as np


def pick_plan(pilots, alpha, beta, plans, C, U, R, M):
    k = len(pilots)
    X = np.column_stack([np.zeros(k), pilots[:, 0] ** -alpha, pilots[:, 1] ** -beta])
    coef = np.linalg.lstsq(X[:, 1:], pilots[:, 2], rcond=None)[0]
    coef = np.concatenate(([0.0], coef))
    rms = float(np.sqrt(np.mean((X @ coef - pilots[:, 2]) ** 2)))
    n, d = plans[:, 0], plans[:, 1]
    P = np.column_stack([np.ones(len(plans)), n ** -alpha, d ** -beta])
    pred = P @ coef
    ok = (6 * n * d <= C) & (d <= R * U) & (16 * n <= M)
    if not ok.any():
        return 0, 0.0, rms
    pred = np.where(ok, pred, np.inf)
    best = int(np.argmin(pred))
    return best + 1, float(pred[best]), rms


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, p = int(data[at]), int(data[at + 1])
        alpha, beta = float(data[at + 2]), float(data[at + 3])
        C, U, R, M = [float(x) for x in data[at + 4:at + 8]]
        at += 8
        pilots = np.array(data[at:at + 3 * k], dtype=np.float64).reshape(k, 3)
        at += 3 * k
        plans = np.array(data[at:at + 2 * p], dtype=np.float64).reshape(p, 2)
        at += 2 * p
        best, loss, rms = pick_plan(pilots, alpha, beta, plans, C, U, R, M)
        print("%d %.6f %.6f" % (best, loss, rms))


main()
