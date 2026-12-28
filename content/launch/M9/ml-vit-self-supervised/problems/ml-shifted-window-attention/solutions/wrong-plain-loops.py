import sys
import math
import numpy as np


def fenced_attention(x, WQ, WK, WV, bias, mh, mw, sh, sw):
    H, W, _ = x.shape
    d = WQ.shape[1]
    q, k, v = (x @ WQ).tolist(), (x @ WK).tolist(), (x @ WV).tolist()
    bias = bias.tolist()
    root = math.sqrt(d)
    out = np.zeros((H, W, d))
    for r in range(H):
        top_row = (r - sh) // mh * mh + sh
        rows = range(max(0, top_row), min(H, top_row + mh))
        for c in range(W):
            left = (c - sw) // mw * mw + sw
            cols = range(max(0, left), min(W, left + mw))
            mine = q[r][c]
            score, values = [], []
            for y in rows:
                line = bias[r - y + mh - 1]
                for z in cols:
                    score.append(sum(a * b for a, b in zip(mine, k[y][z])) / root + line[c - z + mw - 1])
                    values.append(v[y][z])
            top = max(score)
            power = [math.exp(s - top) for s in score]
            whole = sum(power)
            for i in range(d):
                out[r, c, i] = sum(w * u[i] for w, u in zip(power, values)) / whole
    return out


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        H, W, D, d, mh, mw, sh, sw = (int(v) for v in data[at:at + 8])
        at += 8
        x = table(H * W, D).reshape(H, W, D)
        WQ, WK, WV = table(D, d), table(D, d), table(D, d)
        bias = table(2 * mh - 1, 2 * mw - 1)
        out = fenced_attention(x, WQ, WK, WV, bias, mh, mw, sh, sw)
        for row in np.asarray(out).reshape(H * W, d).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
