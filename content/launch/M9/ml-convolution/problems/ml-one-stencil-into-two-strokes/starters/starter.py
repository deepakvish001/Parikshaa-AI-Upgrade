import sys
import numpy as np


def two_strokes(kernel, image):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    lines = []
    for _ in range(int(data[0])):
        kh, kw, H, W = (int(v) for v in data[at:at + 4])
        at += 4
        kernel = data[at:at + kh * kw].reshape(kh, kw)
        at += kh * kw
        image = data[at:at + H * W].reshape(H, W)
        at += H * W
        pure, error, out = two_strokes(kernel, image)
        lines.append("%s %.6f" % ("yes" if pure else "no", error))
        for row in out.tolist():
            lines.append(" ".join("%.6f" % v for v in row))
    print("\n".join(lines))


main()
