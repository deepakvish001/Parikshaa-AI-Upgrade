import sys
import numpy as np


def blame_brightest(x, g, k, s):
    C, H, W = x.shape
    ho, wo = (H - k) // s + 1, (W - k) // s + 1
    best = np.full((C, ho, wo), -np.inf)
    place = np.zeros((C, ho, wo), dtype=np.int64)
    ids = np.arange(C * H * W).reshape(C, H, W)
    down, right = s * (ho - 1) + 1, s * (wo - 1) + 1
    for a in range(k):
        for b in range(k):
            view = x[:, a:a + down:s, b:b + right:s]
            better = view > best
            best = np.where(better, view, best)
            place = np.where(better, ids[:, a:a + down:s, b:b + right:s], place)
    dx = np.zeros((C, H, W))
    for a in range(k):
        for b in range(k):
            view = x[:, a:a + down:s, b:b + right:s]
            dx[:, a:a + down:s, b:b + right:s] += np.where(view == best, g, 0.0)
    return best, dx.reshape(C, H, W)


def show(a):
    for row in a.reshape(-1, a.shape[-1]):
        print(" ".join("%.3f" % v for v in row))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        C, H, W, k, s = (int(v) for v in data[at:at + 5])
        at += 5
        ho, wo = (H - k) // s + 1, (W - k) // s + 1
        x = data[at:at + C * H * W].reshape(C, H, W).copy()
        at += C * H * W
        g = data[at:at + C * ho * wo].reshape(C, ho, wo).copy()
        at += C * ho * wo
        out, dx = blame_brightest(x, g, k, s)
        show(out)
        show(dx)


main()
