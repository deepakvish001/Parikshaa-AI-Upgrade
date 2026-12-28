import sys
import numpy as np


def patchify(images, p):
    B, H, W, C = images.shape
    blocks = images.reshape(B, H // p, p, W // p, p, C)
    return blocks.transpose(0, 1, 3, 2, 4, 5).reshape(B, (H // p) * (W // p), p * p * C)


def hide(noise, percent):
    n = noise.shape[1]
    keep = max(1, n * (100 - percent) // 100)
    kept = np.sort(np.argsort(noise, axis=1, kind="stable")[:, :keep], axis=1)
    mask = np.ones(noise.shape, dtype=np.int64)
    np.put_along_axis(mask, kept, 0, axis=1)
    return kept, mask


def mae_step(images, p, noise, percent, Z, e, P, S, A):
    x = patchify(images, p)
    kept, mask = hide(noise, percent)
    batch = np.arange(len(x))[:, None]
    table = np.tile(e, (len(x), x.shape[1], 1))
    table[batch, kept] = Z
    guess = S @ (table + P) @ A
    y = (x - x.mean(axis=2, keepdims=True)) / np.sqrt(x.var(axis=2, ddof=1, keepdims=True) + 1e-6)
    size = max(1, int(mask.sum())) * x.shape[2]
    error = (guess - y) * mask[:, :, None]
    loss = (error ** 2).sum() / size
    back = S.T @ (2.0 / size * error @ A.T)
    return mask, loss, back[batch, kept], (back * mask[:, :, None]).sum(axis=(0, 1))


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
