import sys
import numpy as np


def patchify(images, p):
    pass


def hide(noise, percent):
    pass


def mae_step(images, p, noise, percent, Z, e, P, S, A):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        B, H, W, C, p, percent, d = map(int, data[at:at + 7])
        at += 7
        images = take(B, H, W, C)
        n = (H // p) * (W // p)
        noise = take(B, n)
        Z = take(B, max(1, n * (100 - percent) // 100), d)
        e, P, S, A = take(d), take(n, d), take(n, n), take(d, p * p * C)
        mask, loss, gz, ge = mae_step(images, p, noise, percent, Z, e, P, S, A)
        for row in mask:
            print(" ".join(str(int(v)) for v in row))
        print("%.8f" % loss)
        for row in gz.reshape(-1, d):
            print(" ".join("%.8f" % v for v in row))
        print(" ".join("%.8f" % v for v in ge))


main()
