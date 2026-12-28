import sys
import numpy as np


def weigh_runs(x, logits, mu, logvar, betas):
    p = np.clip(1 / (1 + np.exp(np.clip(-logits, -700, 700))), 1e-7, 1 - 1e-7)
    pixel = -(x * np.log(p) + (1 - x) * np.log(1 - p))
    rec = pixel.sum(axis=2).mean(axis=1)
    kl = 0.5 * (mu ** 2 + np.exp(logvar) - logvar - 1).sum(axis=2).mean(axis=1)
    loss = rec + betas[:, None] * kl
    best = np.argmax(loss <= loss.min(axis=1, keepdims=True) + 1e-9, axis=1)
    return -(rec + kl), best, loss[np.arange(len(betas)), best]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        R, n, d, k, b = [int(v) for v in data[at:at + 5]]
        at += 5
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        size = n * (d + 2 * k)
        runs = np.array(data[at:at + R * size], dtype=np.float64).reshape(R, size)
        at += R * size
        logits = runs[:, :n * d].reshape(R, n, d)
        mu = runs[:, n * d:n * (d + k)].reshape(R, n, k)
        logvar = runs[:, n * (d + k):].reshape(R, n, k)
        betas = np.array(data[at:at + b], dtype=np.float64)
        at += b
        elbo, best, loss = weigh_runs(x, logits, mu, logvar, betas)
        print(" ".join("%.8f" % v for v in elbo))
        for i, v in zip(best, loss):
            print("%d %.8f" % (i, v))


main()
