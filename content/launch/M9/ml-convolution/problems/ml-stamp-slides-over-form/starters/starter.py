import sys
import numpy as np


def slide_and_turn(image, kernel):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        H, W, kh, kw = (int(v) for v in data[at:at + 4])
        at += 4
        image = data[at:at + H * W].reshape(H, W)
        at += H * W
        kernel = data[at:at + kh * kw].reshape(kh, kw)
        at += kh * kw
        out, gap = slide_and_turn(image, kernel)
        print(len(out), len(out[0]))
        for table in (out, gap):
            for row in table:
                print(" ".join("%d" % v for v in row))


main()
