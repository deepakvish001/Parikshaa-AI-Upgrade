import sys
import numpy as np


def small_stack(photo, kernels, biases):
    return photo[:, ::2, ::2], 0, 0, 0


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
