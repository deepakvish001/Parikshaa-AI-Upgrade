import sys
import numpy as np


def conv(x, w, stride, pad):
    """x (N, C, H, W), w (O, C, k, k): slides with the given stride over x with `pad` zeros on every side."""
    O, C, k, _ = w.shape
    full = np.pad(x, ((0, 0), (0, 0), (pad, pad), (pad, pad)))
    windows = np.lib.stride_tricks.sliding_window_view(full, (k, k), axis=(2, 3))[:, :, ::stride, ::stride]
    N, _, h, v = windows.shape[:4]
    table = windows.transpose(0, 2, 3, 1, 4, 5).reshape(N * h * v, C * k * k)
    return (table @ w.reshape(O, -1).T).reshape(N, h, v, O).transpose(0, 3, 1, 2)


def relu(z):
    return np.maximum(z, 0)


def shortcut_block(x, w1, w2, w3, wp, stride):
    road = relu(conv(x, w1, 1, 0))
    road = relu(conv(road, w2, stride, 1))
    road = relu(conv(road, w3, 1, 0))
    if x.shape[1] != road.shape[1]:
        side = conv(x, wp, stride, 0)
    else:
        side = x[:, :, :road.shape[2], :road.shape[3]]
    return road + side


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        N, C, H, W, M, O, s = (int(v) for v in take(7))
        x = take(N, C, H, W)
        w1, w2, w3 = take(M, C, 1, 1), take(M, M, 3, 3), take(O, M, 1, 1)
        wp = take(O, C, 1, 1) if s != 1 or O != C else None
        out = shortcut_block(x, w1, w2, w3, wp, s)
        print(*out.shape)
        for row in out.reshape(-1, out.shape[3]).tolist():
            print(" ".join("%.4f" % v for v in row))


main()
