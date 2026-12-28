import sys
import numpy as np


def write_live(x, wq, wk, wv, fade):
    W = len(fade)
    keys = np.zeros((W, wk.shape[1]))
    values = np.zeros((W, wv.shape[1]))
    out = np.zeros((len(x), wv.shape[1]))
    for t in range(len(x)):
        place = t % W
        keys[place] = x[t] @ wk
        values[place] = x[t] @ wv
        filled = min(t + 1, W)
        steps_back = np.minimum(t - np.arange(filled), W - 1)
        score = keys[:filled] @ (x[t] @ wq) / np.sqrt(wk.shape[1]) + fade[steps_back]
        share = np.exp(score - score.max())
        out[t] = share @ values[:filled] / share.sum()
    return out


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(rows, cols):
        nonlocal at
        block = data[at:at + rows * cols].reshape(rows, cols)
        at += rows * cols
        return block

    for _ in range(int(data[0])):
        n, d, m, r, W = (int(v) for v in take(1, 5)[0])
        x, wq, wk, wv = take(n, d), take(d, m), take(d, m), take(d, r)
        fade = take(1, W)[0]
        for row in write_live(x, wq, wk, wv, fade).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
