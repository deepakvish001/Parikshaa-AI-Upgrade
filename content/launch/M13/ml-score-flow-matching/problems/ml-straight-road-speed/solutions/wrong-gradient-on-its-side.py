import sys
import numpy as np


def road_speed(X0, P, q, pick, tau, A, b, c):
    s = tau[:, None]
    x = (1 - s) * X0 + s * P[pick]
    miss = x @ A.T + s * b + c - (P[pick] - X0)
    loss = (miss ** 2).sum() / len(x)
    grad = 2 * x.T @ miss / len(x)

    # which point is a drop at x likely to go to?
    dist = ((x[:, None] - s[:, :, None] * P[None]) ** 2).sum(axis=2)
    logs = np.log(q) - dist / (2 * (1 - s) ** 2)
    chance = np.exp(logs - logs.max(axis=1, keepdims=True))
    chance /= chance.sum(axis=1, keepdims=True)
    return loss, grad, (chance @ P - x) / (1 - s)


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(kind, *shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=kind).reshape(shape)

    for _ in range(int(data[0])):
        n, m, d = [int(v) for v in data[at:at + 3]]
        at += 3
        A, b, c = take(np.float64, d, d), take(np.float64, d), take(np.float64, d)
        q, P = take(np.int64, m), take(np.float64, m, d)
        pick, tau, X0 = take(np.int64, n), take(np.float64, n), take(np.float64, n, d)
        loss, grad, speed = road_speed(X0, P, q, pick, tau, A, b, c)
        print("%.6f" % loss)
        for row in np.vstack((grad, speed)):
            print(" ".join("%.6f" % v for v in row))


main()
