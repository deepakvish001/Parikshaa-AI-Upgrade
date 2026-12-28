import sys
import numpy as np


def spoil_chance(train, label, fresh):
    gone, gone_new = np.isnan(train), np.isnan(fresh)
    held = np.maximum(np.sum(~gone, axis=0), 1)
    mean = np.where(gone, 0.0, train).sum(axis=0) / held
    x = np.hstack([np.where(gone, mean, train), gone])
    z = np.hstack([np.where(gone_new, mean, fresh), gone_new])
    middle, spread = x.mean(axis=0), x.std(axis=0)
    spread[spread < 1e-9] = 1.0
    x = np.hstack([(x - middle) / spread, np.ones((len(x), 1))])
    z = np.hstack([(z - middle) / spread, np.ones((len(z), 1))])
    penalty = np.ones(x.shape[1])
    penalty[-1] = 1e-6
    w = np.zeros(x.shape[1])
    for _ in range(15):
        p = 1 / (1 + np.exp(-np.clip(x @ w, -30, 30)))
        slope = x.T @ (p - label) + penalty * w
        bend = (x.T * (p * (1 - p))) @ x + np.diag(penalty)
        w -= np.linalg.solve(bend, slope)
    return 1 / (1 + np.exp(-np.clip(z @ w, -30, 30)))


def main():
    data = sys.stdin.read().replace("?", "nan").split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at + 2:at + 5])
        at += 5
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        fresh = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        chance = spoil_chance(table[:, :d].copy(), table[:, d].astype(np.int64), fresh)
        print(" ".join("%.6f" % v for v in chance))


main()
