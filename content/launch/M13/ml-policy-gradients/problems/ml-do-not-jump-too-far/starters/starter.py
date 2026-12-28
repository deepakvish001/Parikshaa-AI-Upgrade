import sys
import numpy as np


def careful_training(X, act, old_logp, adv, theta, lr, clip, epochs, size, limit):
    pass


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
