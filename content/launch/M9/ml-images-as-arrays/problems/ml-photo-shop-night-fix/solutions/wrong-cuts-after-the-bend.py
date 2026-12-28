import sys
import numpy as np


def fix_night_photo(photo, bright, contrast, gamma):
    x = photo.astype(np.float64) + bright
    x = 128 + contrast * (x - 128)
    with np.errstate(invalid="ignore"):
        x = 255 * (x / 255) ** gamma
    return np.clip(x, 0, 255)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, C = int(data[at]), int(data[at + 1]), int(data[at + 2])
        bright, contrast, gamma = int(data[at + 3]), float(data[at + 4]), float(data[at + 5])
        at += 6
        photo = np.array(data[at:at + H * W * C], dtype=np.int64).astype(np.uint8).reshape(H, W, C)
        at += H * W * C
        done = fix_night_photo(photo, bright, contrast, gamma)
        for row in done.reshape(H, W * C).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
