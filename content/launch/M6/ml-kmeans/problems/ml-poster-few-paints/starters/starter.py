import sys
import numpy as np


def pick_paints(image, k):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        h, w, k = (int(v) for v in data[at:at + 3])
        at += 3
        image = data[at:at + 3 * h * w].reshape(h, w, 3).astype(np.uint8)
        at += 3 * h * w
        for c in pick_paints(image, k):
            print("%.4f %.4f %.4f" % tuple(c))


main()
