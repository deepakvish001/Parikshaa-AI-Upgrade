import sys
import numpy as np


def one_step(A, C, seen, p, centre, near, luck, rate):
    pass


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
