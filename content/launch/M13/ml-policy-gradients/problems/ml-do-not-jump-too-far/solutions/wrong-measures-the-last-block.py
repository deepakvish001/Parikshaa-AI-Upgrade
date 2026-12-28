import sys
import numpy as np


def log_chances(X, theta):
    z = X @ theta
    z -= z.max(axis=1, keepdims=True)
    return z - np.log(np.exp(z).sum(axis=1, keepdims=True))


def careful_training(X, act, old_logp, adv, theta, lr, clip, epochs, size, limit):
    n = len(act)
    rows = np.arange(n)

    def distance(weights):
        gap = log_chances(X, weights)[rows, act] - old_logp
        return float(np.mean(np.expm1(gap) - gap))

    kept, theta = 0, theta.copy()
    far = distance(theta)
    for _ in range(epochs):
        new = theta.copy()
        for i in range(0, n, size):
            x, a, good = X[i:i + size], act[i:i + size], adv[i:i + size]
            pick = rows[:len(a)]
            logs = log_chances(x, new)
            r = np.exp(logs[pick, a] - old_logp[i:i + size])
            free = r * good <= np.clip(r, 1 - clip, 1 + clip) * good
            push = np.where(free, r * good, 0.0) / len(a)
            slope = -np.exp(logs) * push[:, None]
            slope[pick, a] += push
            new += lr * (x.T @ slope)
        gap = log_chances(x, new)[pick, a] - old_logp[i:i + size]
        now = float(np.mean(np.expm1(gap) - gap))
        if now > limit:
            break
        theta, far = new, now
        kept += 1
    return theta, kept, far


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, A, epochs, size = (int(v) for v in data[at:at + 5])
        lr, clip, limit = (float(v) for v in data[at + 5:at + 8])
        at += 8
        log = np.array(data[at:at + n * (3 + d)], dtype=np.float64).reshape(n, 3 + d)
        at += n * (3 + d)
        theta = np.array(data[at:at + d * A], dtype=np.float64).reshape(d, A)
        at += d * A
        theta, kept, far = careful_training(log[:, 3:].copy(), log[:, 0].astype(np.int64), log[:, 1].copy(), log[:, 2].copy(), theta, lr, clip, epochs, size, limit)
        print("%d %.6f" % (kept, far))
        print(" ".join("%.6f" % v for v in np.asarray(theta).ravel()))


main()
