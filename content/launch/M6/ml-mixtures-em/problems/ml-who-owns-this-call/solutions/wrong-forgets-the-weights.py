import sys
import numpy as np


def share_calls(x, weights, means, variances):
    with np.errstate(divide="ignore"):
        logs = np.log(np.full(len(weights), 1.0 / len(weights)))
    logs = logs - 0.5 * np.log(2 * np.pi * variances).sum(axis=1)
    gap = x[:, None, :] - means[None, :, :]
    logs = logs - 0.5 * (gap ** 2 / variances).sum(axis=2)
    top = logs.max(axis=1, keepdims=True)
    part = np.exp(logs - top)
    total = part.sum(axis=1, keepdims=True)
    score = float((top + np.log(total)).sum())
    return part / total, score


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, d, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x = table(n, d)
        weights = table(1, k)[0]
        means = table(k, d)
        variances = table(k, d)
        shares, score = share_calls(x, weights, means, variances)
        print("%.6f" % score)
        for row in shares:
            print(" ".join("%.6f" % v for v in row))


main()
