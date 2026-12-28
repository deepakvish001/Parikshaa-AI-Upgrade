import sys
import numpy as np


def places(scores, fraud):
    up = scores[fraud == 1].tolist()
    down = scores[fraud == 0].tolist()
    ups, downs = [0.0] * len(up), [0.0] * len(down)
    for i, x in enumerate(up):
        for j, y in enumerate(down):
            if x > y:
                ups[i] += 1
                downs[j] += 1
            elif x == y:
                ups[i] += 0.5
                downs[j] += 0.5
    return np.array(ups) / len(down), np.array(downs) / len(up)


def compare_models(a, b, fraud):
    ua, da = places(a, fraud)
    ub, db = places(b, fraud)
    v = np.var(ua - ub, ddof=1) / len(ua) + np.var(da - db, ddof=1) / len(da)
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
