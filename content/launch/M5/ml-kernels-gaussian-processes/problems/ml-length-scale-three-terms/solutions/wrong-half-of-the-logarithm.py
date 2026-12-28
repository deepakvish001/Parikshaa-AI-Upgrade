import sys
import numpy as np


def pick_length(t, y, s, v, lengths):
    n = len(t)
    gaps = (t[:, None] - t[None, :]) ** 2
    table = np.empty((len(lengths), 3))
    for i, ell in enumerate(lengths):
        C = s * np.exp(-gaps / (2.0 * ell * ell)) + v * np.eye(n)
        low = np.linalg.cholesky(C)
        z = np.linalg.solve(low, y)
        table[i] = -0.5 * (z @ z), -0.5 * np.log(np.diag(low)).sum(), -0.5 * n * np.log(2.0 * np.pi)
    total = table.sum(axis=1)
    best = lengths[total > total.max() - 1e-9].min()
    return best, table


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, g = int(data[at]), int(data[at + 1])
        s, v = float(data[at + 2]), float(data[at + 3])
        at += 4
        t, y, lengths = data[at:at + n], data[at + n:at + 2 * n], data[at + 2 * n:at + 2 * n + g]
        at += 2 * n + g
        best, table = pick_length(t, y, s, v, lengths)
        out.append("%.8f" % best)
        for a, b, c in table:
            out.append("%.8f %.8f %.8f %.8f" % (a, b, c, a + b + c))
    print("\n".join(out))


main()
