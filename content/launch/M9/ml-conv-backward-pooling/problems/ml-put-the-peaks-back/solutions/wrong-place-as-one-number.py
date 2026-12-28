import sys
import numpy as np


def peaks_round_trip(x, w, gu, k, s):
    C, H, W = x.shape
    H2, W2 = gu.shape[1:]
    ho, wo = w.shape[1:]
    best = np.full((C, ho, wo), -np.inf)
    spot = np.zeros((C, ho, wo), dtype=np.int64)
    down, right = s * (ho - 1) + 1, s * (wo - 1) + 1
    for a in range(k):
        for b in range(k):
            view = x[:, a:a + down:s, b:b + right:s]
            better = view > best
            best = np.where(better, view, best)
            spot = np.where(better, a * k + b, spot)
    row = spot // k + s * np.arange(ho)[:, None]
    col = spot % k + s * np.arange(wo)
    chan = np.broadcast_to(np.arange(C)[:, None, None], row.shape)
    place = row * W + col
    fits = place < H2 * W2
    row0, col0 = row, col
    row, col = place // W2, place % W2
    turn = np.arange(C * ho * wo).reshape(C, ho, wo)
    last = np.full((C, H2, W2), -1)
    np.maximum.at(last, (chan[fits], row[fits], col[fits]), turn[fits])
    seen = np.zeros(C * ho * wo, dtype=bool)
    seen[last[last >= 0]] = True
    seen = seen.reshape(C, ho, wo)
    at = (chan[seen], row[seen], col[seen])
    u = np.zeros((C, H2, W2))
    u[at] = (best * w)[seen]
    gy = np.zeros((C, ho, wo))
    gy[seen] = gu[at]
    dx = np.zeros((C, H, W))
    np.add.at(dx, (chan, row0, col0), gy * w)
    return u, dx, gy * best


def show(a):
    for row in a.reshape(-1, a.shape[-1]) + 0.0:
        print(" ".join("%.3f" % v for v in row))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        C, H, W, k, s, H2, W2 = (int(v) for v in data[at:at + 7])
        at += 7
        ho, wo = (H - k) // s + 1, (W - k) // s + 1
        x = data[at:at + C * H * W].reshape(C, H, W).copy()
        at += C * H * W
        w = data[at:at + C * ho * wo].reshape(C, ho, wo).copy()
        at += C * ho * wo
        gu = data[at:at + C * H2 * W2].reshape(C, H2, W2).copy()
        at += C * H2 * W2
        u, dx, dw = peaks_round_trip(x, w, gu, k, s)
        show(u)
        show(dx)
        show(dw)


main()
