import sys
import numpy as np


def new_speeds(d, L, N, base, alpha, beta):
    old = base ** (-2.0 * np.arange(d // 2) / d)
    s = max(1.0, N / L)
    turns = L * old / (2 * np.pi)
    keep = np.clip((turns - alpha) / (beta - alpha), 0, 1)
    return (1 - keep) * old / s + keep * old, 0.1 * np.log(s) + 1


def turn(x, pos, speeds):
    angle = pos[:, None] * speeds
    cos, sin = np.cos(angle), np.sin(angle)
    out = np.empty(x.shape)
    out[:, 0::2] = x[:, 0::2] * cos - x[:, 1::2] * sin
    out[:, 1::2] = x[:, 0::2] * sin + x[:, 1::2] * cos
    return out


def attend(Q, K, V, pos, speeds, c):
    n, d = Q.shape
    score = (c * turn(Q, pos, speeds)) @ (c * turn(K, pos, speeds)).T / np.sqrt(d)
    score[np.triu_indices(n, 1)] = -np.inf
    weights = np.exp(score - score.max(axis=1, keepdims=True))
    weights /= weights.sum(axis=1, keepdims=True)
    return weights, weights @ V


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        n, d, m, L, N = map(int, data[at:at + 5])
        base, alpha, beta = map(float, data[at + 5:at + 8])
        at += 8
        pos, Q, K, V = take(n), take(n, d), take(n, d), take(n, m)
        speeds, c = new_speeds(d, L, N, base, alpha, beta)
        weights, out = attend(Q, K, V, pos, speeds, c)
        safe = np.where(weights > 0, weights, 1.0)
        entropy = -(safe * np.log(safe)).sum(axis=1).mean()
        stretch = base ** (-2.0 * np.arange(d // 2) / d) / speeds
        print(" ".join("%.8f" % v for v in stretch))
        print("%.8f %.8f" % (c, entropy))
        for row in out:
            print(" ".join("%.8f" % v for v in row))


main()
