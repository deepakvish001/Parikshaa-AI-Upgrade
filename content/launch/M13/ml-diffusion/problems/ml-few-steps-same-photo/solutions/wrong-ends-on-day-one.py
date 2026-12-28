import sys
import numpy as np


def guess_noise(x, day, T, A, c):
    return x @ A + day / T * c


def few_steps(x, A, c, share, K, eta, noise):
    T = len(share)
    s = np.concatenate(([1.0], share))
    stops = [(j * T + K - 1) // K for j in range(K, -1, -1)]
    knob = eta[:, None]
    for i in range(K):
        a, b = stops[i], max(stops[i + 1], 1)
        e = guess_noise(x, a, T, A, c)
        clean = (x - np.sqrt(1 - s[a]) * e) / np.sqrt(s[a])
        sigma = knob * np.sqrt((1 - s[b]) / (1 - s[a]) * (1 - s[a] / s[b]))
        old = np.sqrt(np.maximum(1 - s[b] - sigma ** 2, 0))
        x = np.sqrt(s[b]) * clean + old * e + sigma * noise[i]
    return x


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def table(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape).copy()

    for _ in range(int(data[0])):
        N, D, T, K = table(4).astype(int).tolist()
        A, c, share, eta = table(D, D), table(D), table(T), table(N)
        x, noise = table(N, D), table(K, N, D)
        for row in few_steps(x, A, c, share, K, eta, noise):
            print(" ".join("%.6f" % v for v in row))


main()
