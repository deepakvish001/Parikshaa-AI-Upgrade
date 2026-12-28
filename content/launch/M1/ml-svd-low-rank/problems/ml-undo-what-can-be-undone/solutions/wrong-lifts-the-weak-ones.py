import sys
import numpy as np


def set_faders(A, B, cuts):
    U, s, Vt = np.linalg.svd(A, full_matrices=False)
    keep = s[:, None] > cuts[None, :] * s[0]
    along = U.T @ B
    safe = np.where(s > 0, s, 1.0)[:, None]
    floor = np.maximum(cuts[None, :] * s[0], 1e-300)
    X = Vt.T @ np.where(keep, along / safe, along / floor)
    return X, keep.sum(axis=0)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, songs = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        A = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        cuts = np.array(data[at:at + songs], dtype=np.float64)
        at += songs
        B = np.array(data[at:at + m * songs], dtype=np.float64).reshape(m, songs)
        at += m * songs
        X, kept = set_faders(A, B, cuts)
        for row in np.round(np.asarray(X, dtype=np.float64), 6) + 0.0:
            out.append(" ".join("%.6f" % v for v in row))
        out.append(" ".join("%d" % k for k in kept))
    print("\n".join(out))


main()
