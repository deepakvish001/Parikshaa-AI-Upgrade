import sys
import numpy as np


def one_step(A, C, seen, p, centre, near, luck, rate):
    n, k = luck.shape
    weights = np.zeros(len(seen))
    weights[seen > 0] = seen[seen > 0].astype(np.float64) ** p
    running = np.cumsum(weights / weights.sum())
    drawn = np.searchsorted(running, luck, side="right")
    drawn = np.minimum(drawn, np.flatnonzero(weights)[-1])
    words = np.column_stack([near, drawn])
    keep = np.ones((n, k + 1))
    keep[:, 1:] = drawn != near[:, None]
    sign = np.ones(k + 1)
    sign[0] = -1.0
    a = A[centre]
    c = C[words]
    x = np.einsum("nd,nkd->nk", a, c) * sign
    np.seterr(all="ignore")
    cost = np.where(keep > 0, -np.log(1.0 / (1.0 + np.exp(x))), 0.0)
    loss = cost.sum() / n
    slope = np.exp(-np.logaddexp(0.0, -x)) * sign * keep / n
    GA = np.zeros_like(A)
    GC = np.zeros_like(C)
    np.add.at(GA, centre, np.einsum("nk,nkd->nd", slope, c))
    np.add.at(GC, words, slope[:, :, None] * a[:, None, :])
    return loss, A - rate * GA, C - rate * GC


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        V, d, n, k = [int(x) for x in data[at:at + 4]]
        p, rate = float(data[at + 4]), float(data[at + 5])
        at += 6
        seen = np.array(data[at:at + V], dtype=np.int64)
        at += V
        A = np.array(data[at:at + V * d], dtype=np.float64).reshape(V, d)
        at += V * d
        C = np.array(data[at:at + V * d], dtype=np.float64).reshape(V, d)
        at += V * d
        rows = np.array(data[at:at + n * (k + 2)], dtype=np.float64).reshape(n, k + 2)
        at += n * (k + 2)
        centre, near = rows[:, 0].astype(np.int64), rows[:, 1].astype(np.int64)
        loss, newA, newC = one_step(A, C, seen, p, centre, near, rows[:, 2:].copy(), rate)
        out.append("%.6f" % loss)
        for row in newA.tolist() + newC.tolist():
            out.append(" ".join(["%.6f" % x for x in row]))
    print("\n".join(out))


main()
