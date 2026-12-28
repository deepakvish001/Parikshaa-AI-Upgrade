import sys
import numpy as np


def filled_rows_bill(logits, label, blank):
    slope = np.exp(logits - logits.max(axis=1, keepdims=True))
    slope = slope / slope.sum(axis=1, keepdims=True) / max(1, int((label != blank).sum()))
    keep = np.flatnonzero(label != blank)
    if len(keep) == 0:
        return 0.0, slope
    z = logits[keep]
    z = z - z.max(axis=1, keepdims=True)
    log_p = z - np.log(np.exp(z).sum(axis=1, keepdims=True))
    at = np.arange(len(keep))
    right = label[keep]
    part = np.exp(log_p)
    part[at, right] -= 1.0
    slope[keep] = part / len(keep)
    return -log_p[at, right].mean(), slope


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, blank = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        logits = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        label = np.array(data[at:at + n], dtype=np.int64)
        at += n
        loss, slope = filled_rows_bill(logits, label, blank)
        print("%.8f" % loss)
        for row in slope.tolist():
            print(" ".join("%.8f" % v for v in row))


main()
