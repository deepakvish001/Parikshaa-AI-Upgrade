import sys
import numpy as np


def grey_copy(photo, weights):
    if photo.ndim == 2:
        return photo.astype(np.float64)
    return photo[:, :, ::-1].astype(np.float64) @ weights


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, C = int(data[at]), int(data[at + 1]), int(data[at + 2])
        weights = np.array(data[at + 3:at + 6], dtype=np.float64)
        at += 6
        photo = np.array(data[at:at + H * W * C], dtype=np.int64).astype(np.uint8)
        at += H * W * C
        photo = photo.reshape(H, W) if C == 1 else photo.reshape(H, W, C)
        grey = grey_copy(photo, weights)
        if grey.shape != (H, W):
            print("wrong shape", grey.shape)
            continue
        for row in grey.tolist():
            print(" ".join("%.4f" % v for v in row))


main()
