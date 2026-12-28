import sys
import numpy as np


def left_out_errors(A, y):
    out = []
    for i in range(len(y)):
        keep = np.arange(len(y)) != i
        c, _, rank, _ = np.linalg.lstsq(A[keep], y[keep], rcond=None)
        out.append(y[i] - A[i] @ c if rank == A.shape[1] else np.nan)
    return np.array(out)
    Q = np.linalg.qr(A)[0]
    miss = y - Q @ (Q.T @ y)
    free = 1.0 - np.sum(Q * Q, axis=1)
    alone = free < 1e-9
    free[alone] = 1.0
    errors = miss / free
    errors[alone] = np.nan
    return errors


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        rows = np.array(data[at:at + m * (n + 1)], dtype=np.float64).reshape(m, n + 1)
        at += m * (n + 1)
        for e in left_out_errors(rows[:, :n].copy(), rows[:, n].copy()):
            out.append("alone" if np.isnan(e) else "%.6f" % (round(float(e), 6) + 0.0))
    print("\n".join(out))


main()
