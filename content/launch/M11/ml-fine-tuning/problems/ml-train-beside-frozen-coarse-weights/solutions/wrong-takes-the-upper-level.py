import sys
import numpy as np


def coarse_step(W, levels, block, A, B, alpha, X, Y, lr):
    m, n = W.shape
    flat = np.zeros(-(-m * n // block) * block)
    flat[:m * n] = W.ravel()
    parts = flat.reshape(-1, block)
    scale = np.abs(parts).max(axis=1, keepdims=True)
    unit = parts / np.where(scale > 0, scale, 1.0)
    away = np.abs(unit[:, :, None] - levels)
    code = 15 - np.argmax((away <= away.min(axis=2, keepdims=True) + 1e-9)[:, :, ::-1], axis=2)
    coarse = (levels[code] * scale).ravel()[:m * n].reshape(m, n)
    worst = np.abs(coarse - W).max()

    s = alpha / A.shape[0]
    rest = X @ coarse.T - Y
    R = rest + s * (X @ A.T) @ B.T
    G = s * 2.0 / R.size * (R.T @ X)
    new_A = A - lr * (B.T @ G)
    new_B = B - lr * (G @ A.T)
    after = rest + s * (X @ new_A.T) @ new_B.T
    return worst, (R ** 2).mean(), (after ** 2).mean(), new_A, new_B


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, r, k, block, alpha = (int(x) for x in data[at:at + 6])
        lr = float(data[at + 6])
        at += 7
        parts = []
        for shape in ((16,), (m, n), (r, n), (m, r), (k, n), (k, m)):
            size = int(np.prod(shape))
            parts.append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
            at += size
        levels, W, A, B, X, Y = parts
        worst, before, after, new_A, new_B = coarse_step(W, levels, block, A, B, alpha, X, Y, lr)
        print("%.8f %.8f %.8f" % (worst, before, after))
        for row in list(new_A) + list(new_B):
            print(" ".join("%.8f" % (x + 0.0) for x in row))


main()
