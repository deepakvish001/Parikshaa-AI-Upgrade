import sys
import numpy as np


def square_up(edges):
    m, n = edges.shape
    clean = np.zeros((m, min(m, n)))
    kept = []
    for j in range(n):
        a = edges[:, j]
        size = np.sqrt((edges * edges).sum(axis=0).max())
        q = clean[:, :len(kept)]
        rest = a - q @ (q.T @ a)
        rest = rest - q @ (q.T @ rest)
        left = np.sqrt(rest @ rest)
        if left <= 1e-9 * size:
            continue
        clean[:, len(kept)] = rest / left
        kept.append(j)
    return clean[:, :len(kept)], kept


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        edges = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        clean, kept = square_up(edges)
        print(" ".join(str(int(v)) for v in [len(kept)] + list(kept)))
        if len(kept):
            for row in np.asarray(clean).tolist():
                print(" ".join("%.6f" % v for v in row))


main()
