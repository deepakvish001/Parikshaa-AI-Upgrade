import sys
import numpy as np


def turn_only(A, gain, x):
    wide = A.shape[0] < A.shape[1]
    Q, R = np.linalg.qr(A.T if wide else A)
    Q = Q * np.where(np.diag(R) < 0, -1.0, 1.0)
    U, _, Vt = np.linalg.svd(A, full_matrices=False)
    W = gain * (U @ Vt)
    size = np.linalg.norm(x)
    stretch = np.linalg.norm(W @ x) / size if size > 0 else 0.0
    return W, stretch


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, gain = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        A = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        W, stretch = turn_only(A, gain, x)
        for row in np.asarray(W).tolist():
            out.append(" ".join("%.8f" % v for v in row))
        out.append("%.8f" % stretch)
    print("\n".join(out))


main()
