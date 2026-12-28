import sys
import numpy as np


def train_sorter(x, y, w1, b1, w2, b2, rate, lam, steps):
    n = len(x)
    rows = np.arange(n)
    losses = np.zeros(steps + 1)
    for step in range(steps + 1):
        hidden = np.tanh(x @ w1 + b1)
        score = hidden @ w2 + b2
        low = score - score.max(axis=1, keepdims=True)
        whole = np.exp(score)
        logs = np.log(whole / whole.sum(axis=1, keepdims=True))
        losses[step] = lam / 2 * ((w1 ** 2).sum() + (w2 ** 2).sum()) - logs[rows, y].mean()
        if step == steps:
            break
        err = np.exp(logs)
        err[rows, y] -= 1
        err /= n
        back = err @ w2.T * (1 - hidden ** 2)
        g_w2 = hidden.T @ err + lam * w2
        g_w1 = x.T @ back + lam * w1
        w2 = w2 - rate * g_w2
        b2 = b2 - rate * err.sum(axis=0)
        w1 = w1 - rate * g_w1
        b1 = b1 - rate * back.sum(axis=0)
    picks = np.argmax(low >= -1e-7, axis=1)
    return losses, (picks == y).mean()


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols):
        nonlocal at
        block = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return block

    for _ in range(int(data[0])):
        n, d, h, c, steps = (int(v) for v in data[at:at + 5])
        rate, lam = float(data[at + 5]), float(data[at + 6])
        at += 7
        x = take(n, d)
        y = take(1, n)[0].astype(np.int64)
        w1, b1 = take(d, h), take(1, h)[0]
        w2, b2 = take(h, c), take(1, c)[0]
        losses, share = train_sorter(x, y, w1, b1, w2, b2, rate, lam, steps)
        print(" ".join("%.6f" % v for v in losses))
        print("%.6f" % share)


main()
