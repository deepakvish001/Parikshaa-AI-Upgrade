import sys
import numpy as np


def places(scores, fraud):
    up, down = scores[fraud == 1], scores[fraud == 0]
    m, n = len(up), len(down)
    su, sd = np.sort(up), np.sort(down)
    ups = (np.searchsorted(sd, up, side="left") + np.searchsorted(sd, up, side="right")) / (2 * n)
    downs = 1 - (np.searchsorted(su, down, side="left") + np.searchsorted(su, down, side="right")) / (2 * m)
    return ups, downs


def compare_models(a, b, fraud):
    ua, da = places(a, fraud)
    ub, db = places(b, fraud)
    m, n = len(ua), len(da)
    v = (np.var(ua, ddof=1) + np.var(ub, ddof=1)) / m + (np.var(da, ddof=1) + np.var(db, ddof=1)) / n
    auc_a, auc_b = ua.mean(), ub.mean()
    if v < 1e-12:
        return auc_a, auc_b, 0.0, 0.0
    se = np.sqrt(v)
    return auc_a, auc_b, se, (auc_a - auc_b) / se


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        at += 1
        a, b, fraud = data[at:at + 3 * k].reshape(3, k).copy()
        at += 3 * k
        print("%.6f %.6f %.6f %.6f" % tuple(float(x) for x in compare_models(a, b, fraud)))


main()
