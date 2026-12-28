import sys
import numpy as np


def ledger_ink(img, r, c):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        H, W, r, c = [int(x) for x in data[at:at + 4]]
        at += 4
        img = np.array(data[at:at + H * W], dtype=np.int64).astype(np.uint8).reshape(H, W)
        at += H * W
        mean, ink = ledger_ink(img, r, c)
        for m, row in zip(mean, ink):
            out.append("%.6f %s" % (m.sum(), "".join("#" if v else "." for v in row)))
    print("\n".join(out))


main()
