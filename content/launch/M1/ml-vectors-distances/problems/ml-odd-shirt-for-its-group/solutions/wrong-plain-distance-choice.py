import sys
import numpy as np


def odd_shirt(shirts, size, centres, m):
    z = shirts - centres[size]
    odd = np.sqrt(np.maximum(((z @ m) * z).sum(axis=1), 0.0))
    far = (z * z).sum(axis=1)
    row = int(np.flatnonzero(far >= far.max() - 1e-9)[0])
    return row, odd


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, g, d = (int(v) for v in data[at:at + 3])
        at += 3
        centres = data[at:at + g * d].reshape(g, d).copy()
        at += g * d
        m = data[at:at + d * d].reshape(d, d).copy()
        at += d * d
        rows = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        given = rows[:, 1:].copy(), rows[:, 0].astype(np.int64), centres, m
        before = [v.copy() for v in given]
        row, odd = odd_shirt(*given)
        out.append("%d" % row)
        out.append(" ".join("%.6f" % v for v in odd))
        if not all(np.array_equal(p, q) for p, q in zip(before, given)):
            out.append("the inputs were changed")
    print("\n".join(out))


main()
