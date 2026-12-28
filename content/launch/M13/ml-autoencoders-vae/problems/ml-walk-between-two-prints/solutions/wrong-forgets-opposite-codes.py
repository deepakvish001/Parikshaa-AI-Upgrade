import sys
import numpy as np


def walk_prints(A, B, W, c, m):
    s = np.linspace(0.0, 1.0, m)
    p = np.tile(1.0 - s, (len(A), 1))
    q = np.tile(s, (len(A), 1))

    def decode(p, q):
        z = p[:, :, None] * A[:, None, :] + q[:, :, None] * B[:, None, :]
        return 1.0 / (1.0 + np.exp(-np.clip(z @ W + c, -500, 500)))

    straight = decode(p, q)
    lengths = np.linalg.norm(A, axis=1) * np.linalg.norm(B, axis=1)
    cosine = (A * B).sum(axis=1) / np.where(lengths > 0, lengths, 1.0)
    use = (lengths > 0) & (cosine <= 0.9995)
    cosine = np.clip(cosine, -1.0, 1.0)
    theta = np.arccos(cosine[use])[:, None]
    p[use] = np.sin((1.0 - s) * theta) / np.sin(theta)
    q[use] = np.sin(s * theta) / np.sin(theta)
    return straight, decode(p, q)


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=np.float64).reshape(rows, cols)

    for _ in range(int(data[0])):
        n, k, d, m = [int(v) for v in data[at:at + 4]]
        at += 4
        A, B, W, c = table(n, k), table(n, k), table(k, d), table(1, d)[0]
        straight, arc = walk_prints(A, B, W, c, m)
        for row in np.concatenate((straight, arc), axis=2).reshape(n * m, 2 * d).tolist():
            print(" ".join("%.8f" % v for v in row))


main()
