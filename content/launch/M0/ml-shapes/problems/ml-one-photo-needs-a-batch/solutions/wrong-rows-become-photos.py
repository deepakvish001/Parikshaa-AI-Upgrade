import sys
import numpy as np


def machine(batch):
    """Takes (photos, rows, columns, colours) and makes the darkest dot of each photo 0."""
    if batch.ndim != 4:
        raise ValueError("machine wants 4 axes, it got %d" % batch.ndim)
    return batch - batch.min(axis=(1, 2, 3), keepdims=True)


def clean_one(photo):
    batch = photo[:, :, np.newaxis, np.newaxis]
    cleaned = machine(batch)
    return np.squeeze(cleaned, axis=(2, 3))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        h, w = int(data[at]), int(data[at + 1])
        at += 2
        photo = np.array(data[at:at + h * w], dtype=np.int64).reshape(h, w)
        at += h * w
        out = clean_one(photo)
        print(*out.shape)
        print(*out.ravel().tolist())


main()
