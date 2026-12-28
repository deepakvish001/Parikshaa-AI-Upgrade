import sys
import numpy as np


def nails_to_line(nails, start, way):
    nails -= start
    off = nails
    size = way @ way
    t = off @ way / size if size > 0 else np.zeros(len(nails))
    feet = start + t[:, None] * way
    left = nails - t[:, None] * way
    return feet, np.sqrt((left * left).sum(axis=1))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        start = data[at:at + d].copy()
        way = data[at + d:at + 2 * d].copy()
        at += 2 * d
        nails = data[at:at + n * d].reshape(n, d).copy()
        at += n * d
        before = nails.copy(), start.copy(), way.copy()
        feet, far = nails_to_line(nails, start, way)
        for i in range(n):
            out.append(" ".join("%.6f" % v for v in feet[i]) + " %.6f" % far[i])
        if not all(np.array_equal(p, q) for p, q in zip(before, (nails, start, way))):
            out.append("the inputs were changed")
    print("\n".join(out))


main()
