import sys
import numpy as np


def guess_sweetness(light, sweet, fresh):
    n, d = light.shape
    mean, spread = light.mean(axis=0), light.std(axis=0)
    spread = np.where(spread < 1e-9, 1.0, spread)
    a, b = (light - mean) / spread, (fresh - mean) / spread
    middle = sweet.mean()
    y = sweet - middle
    alike = a @ a.T
    link = a.T @ y / n
    top = int(np.argmax(np.abs(link)))
    return middle + b[:, top] * link[top]
    best = None
    for price in d * np.logspace(-2, 2, 17):
        inverse = np.linalg.inv(alike + price * np.eye(n))
        hat = alike @ inverse
        out = (y - hat @ y) / (1 - np.diag(hat) - 1 / n)
        error = float(out @ out)
        if best is None or error < best[0]:
            best = (error, inverse @ y)
    return middle + b @ (a.T @ best[1])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at + 2:at + 5])
        at += 5
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        fresh = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        guess = guess_sweetness(table[:, :d].copy(), table[:, d].copy(), fresh)
        print(" ".join("%.4f" % v for v in guess))


main()
