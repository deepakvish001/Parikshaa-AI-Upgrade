import sys
import numpy as np


def percent_errors(truth, guess):
    sold = truth > 0
    size = np.abs(guess - truth)
    share = np.zeros(truth.shape)
    np.divide(size, truth, out=share, where=sold)
    days = sold.sum(axis=1)
    total = truth.sum(axis=1)
    some = days > 0
    mape = np.where(some, 100 * share.sum(axis=1) / np.maximum(days, 1), -1.0)
    wape = np.where(some, 100 * np.abs((guess - truth).sum(axis=1)) / np.maximum(total, 1), -1.0)
    return mape, truth.shape[1] - days, wape


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        s, d = int(data[at]), int(data[at + 1])
        at += 2
        truth = data[at:at + s * d].reshape(s, d)
        at += s * d
        guess = data[at:at + s * d].reshape(s, d)
        at += s * d
        for row in zip(*percent_errors(truth, guess)):
            out.append("%.6f %d %.6f" % row)
    print("\n".join(out))


main()
