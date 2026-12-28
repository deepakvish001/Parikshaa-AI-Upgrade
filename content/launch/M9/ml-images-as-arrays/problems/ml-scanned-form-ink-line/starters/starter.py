import sys
import numpy as np


def ink_line(img):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W = int(data[at]), int(data[at + 1])
        at += 2
        img = np.array(data[at:at + H * W], dtype=np.int64).astype(np.uint8).reshape(H, W)
        at += H * W
        T, b, clear = ink_line(img)
        print("%d %.6f %.6f" % (T, b, clear))


main()
