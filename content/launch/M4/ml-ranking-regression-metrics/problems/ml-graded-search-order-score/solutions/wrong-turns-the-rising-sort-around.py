import sys
import numpy as np


def order_score(scores, grades, k):
    k = min(k, scores.shape[1])
    order = np.argsort(scores, axis=1, kind="stable")[:, ::-1]
    shown = np.take_along_axis(grades, order, axis=1)[:, :k]
    best = -np.sort(-grades, axis=1)[:, :k]
    weight = 1.0 / np.log2(np.arange(2, k + 2))
    real = (2.0 ** shown - 1.0) @ weight
    ideal = (2.0 ** best - 1.0) @ weight
    share = np.zeros(len(real))
    np.divide(real, ideal, out=share, where=ideal > 0)
    return real, share


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        q, m, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        scores = np.array(data[at:at + q * m], dtype=np.float64).reshape(q, m)
        at += q * m
        grades = np.array(data[at:at + q * m], dtype=np.int64).reshape(q, m)
        at += q * m
        real, share = order_score(scores, grades, k)
        out += ["%.6f %.6f" % (real[i], share[i]) for i in range(q)]
    print("\n".join(out))


main()
