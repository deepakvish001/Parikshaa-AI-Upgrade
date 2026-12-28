import sys
import numpy as np


def predict_yield(X, y, X_new):
    return np.full(len(X_new), y.mean())


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, p = (int(v) for v in data[at + 1:at + 4])
        at += 4
        table = data[at:at + n * (p + 1)].reshape(n, p + 1)
        at += n * (p + 1)
        X_new = data[at:at + m * p].reshape(m, p).copy()
        at += m * p
        guess = np.asarray(predict_yield(table[:, :p].copy(), table[:, p].copy(), X_new), dtype=np.float64)
        out += ["%.4f" % v for v in guess.reshape(-1)]
    print("\n".join(out))


main()
