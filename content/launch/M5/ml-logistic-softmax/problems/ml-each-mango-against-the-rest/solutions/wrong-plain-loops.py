import math
import sys
import numpy as np


def sort_mangoes(X, kind, K, steps, rate, X_new):
    n, d = X.shape
    rows, fresh, kind = X.tolist(), X_new.tolist(), kind.tolist()
    models = []
    for k in range(1, K + 1):
        b, w = 0.0, [0.0] * d
        for _ in range(steps):
            db, dw = 0.0, [0.0] * d
            for x, c in zip(rows, kind):
                s = b + sum(p * q for p, q in zip(w, x))
                miss = 1 / (1 + math.exp(-s)) - (c == k)
                db += miss
                for j in range(d):
                    dw[j] += miss * x[j]
            b -= rate * db / n
            w = [p - rate * q / n for p, q in zip(w, dw)]
        models.append((b, w))
    answers, scores = [], []
    for x in fresh:
        s = [b + sum(p * q for p, q in zip(w, x)) for b, w in models]
        best = max(s)
        first = 1 + next(i for i, v in enumerate(s) if v >= best - 1e-9)
        answers.append(0 if best < 0 else first)
        scores.append(best)
    return np.array(answers), np.array(scores)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K, m, steps = map(int, data[at:at + 5])
        rate = float(data[at + 5])
        at += 6
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        X_new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        kinds, best = sort_mangoes(table[:, :d], table[:, d].astype(np.int64), K, steps, rate, X_new)
        for k, s in zip(kinds, best):
            print("%d %.9f" % (k, s))


main()
