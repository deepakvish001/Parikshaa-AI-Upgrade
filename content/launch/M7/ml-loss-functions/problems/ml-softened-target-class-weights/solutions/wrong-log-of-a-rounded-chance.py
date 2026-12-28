import sys
import numpy as np


def softened_loss(logits, labels, weight, soft):
    n, k = logits.shape
    top = logits.max(axis=1, keepdims=True)
    log_p = logits - top
    log_p = np.log(np.exp(log_p) / np.exp(log_p).sum(axis=1, keepdims=True))
    target = np.full((n, k), soft / k)
    target[np.arange(n), labels] += 1.0 - soft
    need = target * weight
    best = need / need.sum(axis=1, keepdims=True)
    log_best = np.log(np.where(best > 0, best, 1.0))
    share = weight[labels].sum()
    return -(need * log_p).sum() / share, -(need * log_best).sum() / share


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, soft = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        weight = np.array(data[at:at + k], dtype=np.float64)
        at += k
        labels = np.array(data[at:at + n], dtype=np.int64)
        at += n
        logits = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        loss, floor = softened_loss(logits, labels, weight, soft)
        print("%.6f %.6f" % (loss + 0.0, floor + 0.0))


main()
