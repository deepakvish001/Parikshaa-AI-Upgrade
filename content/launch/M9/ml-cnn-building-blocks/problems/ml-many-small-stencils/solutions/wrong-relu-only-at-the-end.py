import sys
import numpy as np


def small_stack(photo, kernels, biases):
    x = photo
    H, W = photo.shape[1:]
    for K, b in zip(kernels, biases):
        O, I = K.shape[:2]
        full = np.pad(x, ((0, 0), (1, 1), (1, 1)))
        windows = np.lib.stride_tricks.sliding_window_view(full, (3, 3), axis=(1, 2))
        table = windows.transpose(1, 2, 0, 3, 4).reshape(H * W, I * 9)
        y = table @ K.reshape(O, I * 9).T + b
        x = y.T.reshape(O, H, W)
    x = np.maximum(x, 0)
    h, w = H // 2, W // 2
    out = x[:, :2 * h, :2 * w].reshape(len(x), h, 2, w, 2).max(axis=(2, 4))
    view = 2 * len(kernels) + 1
    small = sum(K.size for K in kernels)
    return out, view, small, photo.shape[0] * len(x) * view ** 2


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        C, H, W, n = (int(v) for v in take(4))
        widths = [int(v) for v in take(n)]
        photo = take(C, H, W)
        kernels, biases = [], []
        for I, O in zip([C] + widths, widths):
            kernels.append(take(O, I, 3, 3))
            biases.append(take(O))
        out, view, small, big = small_stack(photo, kernels, biases)
        print(*out.shape)
        for row in out.reshape(-1, out.shape[2]).tolist():
            print(" ".join("%.4f" % v for v in row))
        print(int(view), int(small), int(big))


main()
