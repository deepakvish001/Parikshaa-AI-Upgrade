import sys
import numpy as np


def box_borders(img):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        H, W = int(data[at]), int(data[at + 1])
        at += 2
        img = np.array(data[at:at + H * W], dtype=np.int64).astype(np.uint8).reshape(H, W)
        at += H * W
        strength, direction = box_borders(img)
        for part in (strength, direction):
            for row in np.asarray(part, dtype=np.float64):
                out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
