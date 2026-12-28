import sys
import numpy as np


def name_signs(old, names, new):
    gap = ((new[:, None] - old[None]) ** 2).sum(axis=(2, 3))
    return names[gap.argmin(axis=1)]
    size = old.shape[1]
    rows, cols = np.mgrid[:size, :size]
    sheet = np.stack([np.ones(size * size), rows.ravel(), cols.ravel()], axis=1)
    lift = np.linalg.pinv(sheet)

    def flat(photos):
        A = photos.reshape(len(photos), -1)
        A = A - (A @ lift.T) @ sheet.T
        A /= np.linalg.norm(A, axis=1, keepdims=True)
        return A.reshape(photos.shape)

    wide = (2 * size, 2 * size)
    F = np.conj(np.fft.rfft2(flat(old), wide))
    G = np.fft.rfft2(flat(new), wide)
    match = np.empty((len(new), len(old)))
    for i in range(len(new)):
        match[i] = np.fft.irfft2(G[i] * F, wide).max(axis=(1, 2))
    signs = np.arange(names.max() + 1)
    mean = np.stack([match[:, names == c].mean(axis=1) for c in signs], axis=1)
    return mean.argmax(axis=1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, p, q = (int(x) for x in data[at + 2:at + 5])
        at += 5
        n = k * p
        block = np.array(data[at:at + n * 197], dtype=np.float64).reshape(n, 197)
        at += n * 197
        new = np.array(data[at:at + q * 196], dtype=np.float64).reshape(q, 14, 14)
        at += q * 196
        got = name_signs(block[:, 1:].reshape(n, 14, 14), block[:, 0].astype(np.int64), new)
        print(" ".join(str(int(x)) for x in got))


main()
