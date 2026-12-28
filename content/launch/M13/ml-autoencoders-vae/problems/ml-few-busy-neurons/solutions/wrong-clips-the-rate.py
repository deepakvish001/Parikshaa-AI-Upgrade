import sys
import numpy as np


def sparse_step(X, W, b, V, c, rho, lam):
    n = len(X)
    A = X @ W + b
    H = 1.0 / (1.0 + np.exp(-A))
    off = 1.0 / (1.0 + np.exp(A))  # 1 - H without the subtraction
    err = H @ V + c - X
    pic = (err ** 2).sum() / (2 * n)
    r = np.clip(H.mean(axis=0), 1e-7, 1 - 1e-7)
    rest = 1.0 - r
    fine = lam * (rho * np.log(rho / r) + (1 - rho) * np.log((1 - rho) / rest)).sum()
    pull = lam * ((1 - rho) / rest - rho / r)
    back = (err @ V.T + pull) / n * (H * off)
    return pic, fine, r, back.sum(axis=0), X.T @ back


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=np.float64).reshape(rows, cols)

    for _ in range(int(data[0])):
        n, d, h = [int(v) for v in data[at:at + 3]]
        rho, lam = float(data[at + 3]), float(data[at + 4])
        at += 5
        X, W, b, V, c = table(n, d), table(d, h), table(1, h)[0], table(h, d), table(1, d)[0]
        pic, fine, rates, for_b, for_W = sparse_step(X, W, b, V, c, rho, lam)
        print("%.8f %.8f" % (pic, fine))
        for row in [rates.tolist(), for_b.tolist()] + for_W.tolist():
            print(" ".join("%.8f" % v for v in row))


main()
