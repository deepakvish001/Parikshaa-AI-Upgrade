import sys
import numpy as np


def pair_model_step(X, y, w0, w, V, rate, reg):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, k = (int(x) for x in data[at:at + 3])
        rate, reg = float(data[at + 3]), float(data[at + 4])
        at += 5
        table = np.array(data[at:at + m * (n + 1)], dtype=np.float64).reshape(m, n + 1)
        at += m * (n + 1)
        w = np.array(data[at:at + n + 1], dtype=np.float64)
        at += n + 1
        V = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        guess, b0, b, U = pair_model_step(table[:, :n], table[:, n], w[0], w[1:], V, rate, reg)
        for row in [guess.tolist(), [b0] + b.tolist()] + U.tolist():
            out.append(" ".join("%.8f" % (x + 0.0) for x in row))
    print("\n".join(out))


main()
