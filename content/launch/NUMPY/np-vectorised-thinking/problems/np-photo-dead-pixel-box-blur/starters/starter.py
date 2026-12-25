import sys
import numpy as np


def soften(img, k):
    # return the new picture
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        r, c, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        img = data[at:at + r * c].reshape(r, c)
        at += r * c
        for row in soften(img, k).tolist():
            print(*row)


main()
