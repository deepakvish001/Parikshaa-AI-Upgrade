import sys
import numpy as np


def class_shares(prior, P):
    with np.errstate(divide="ignore"):
        logs = np.log(np.where(prior == 0, 1e-12, prior)) + np.log(np.where(P == 0, 1e-12, P)).sum(axis=1)
    top = logs.max()
    if np.isneginf(top):
        return prior.copy(), -np.inf
    w = np.exp(logs - top)
    total = w.sum()
    return w / total, top + np.log(total)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, F = int(data[at]), int(data[at + 1])
        at += 2
        prior = np.array(data[at:at + K], dtype=np.float64)
        at += K
        P = np.array(data[at:at + K * F], dtype=np.float64).reshape(K, F)
        at += K * F
        shares, log_total = class_shares(prior, P)
        print(" ".join("%.8f" % s for s in shares), "%.8f" % log_total)


main()
