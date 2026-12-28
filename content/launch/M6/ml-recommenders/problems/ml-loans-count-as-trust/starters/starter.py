import sys
import numpy as np


def learn_from_loans(who, what, times, people, alpha, lam, Q, sweeps):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        people, tools, f, m = (int(x) for x in data[at:at + 4])
        alpha, lam, sweeps = float(data[at + 4]), float(data[at + 5]), int(data[at + 6])
        at += 7
        loans = np.array(data[at:at + 3 * m], dtype=np.int64).reshape(m, 3)
        at += 3 * m
        Q = np.array(data[at:at + tools * f], dtype=np.float64).reshape(tools, f)
        at += tools * f
        P, Q, losses = learn_from_loans(loans[:, 0], loans[:, 1], loans[:, 2], people, alpha, lam, Q, sweeps)
        out.append(" ".join("%.6f" % x for x in losses))
        for row in np.vstack((P, Q)).tolist():
            out.append(" ".join("%.6f" % (x + 0.0) for x in row))
    print("\n".join(out))


main()
