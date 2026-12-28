import sys
import numpy as np


def lesson(Z, V, y, T, a):
    def log_softmax(S):
        S = S - S.max(axis=1, keepdims=True)
        return S - np.log(np.exp(S).sum(axis=1, keepdims=True))

    n = len(Z)
    log_p = log_softmax(V / T)
    log_q = log_softmax(Z / T)
    log_s = log_softmax(Z)
    p = np.exp(log_p)
    rows = np.flatnonzero(y >= 0)
    soft = np.sum(np.exp(log_q) * (log_q - log_p))
    hard = -np.sum(log_s[rows, y[rows]])
    loss = ((1 - a) * hard + a * T * T * soft) / n
    slope = np.zeros(Z.shape)
    slope[rows] = np.exp(log_s[rows])
    slope[rows, y[rows]] -= 1.0
    slope = ((1 - a) * slope + a * T * (np.exp(log_q) - p)) / n
    return float(loss), slope


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, c, T, a = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        Z = np.array(data[at:at + n * c], dtype=np.float64).reshape(n, c)
        at += n * c
        V = np.array(data[at:at + n * c], dtype=np.float64).reshape(n, c)
        at += n * c
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        loss, slope = lesson(Z, V, y, T, a)
        out.append("%.6f" % loss)
        for row in slope.tolist():
            out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
