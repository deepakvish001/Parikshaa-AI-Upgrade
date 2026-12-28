import sys
import numpy as np


def new_size(img, H2, W2, way):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        H, W, C, H2, W2 = [int(x) for x in data[at:at + 5]]
        way = data[at + 5]
        at += 6
        img = np.array(data[at:at + H * W * C], dtype=np.float64).reshape(H, W, C)
        at += H * W * C
        res = np.asarray(new_size(img, H2, W2, way), dtype=np.float64)
        for row in res:
            out.append(" ".join("%.6f" % v for v in row.ravel()))
    print("\n".join(out))


main()
