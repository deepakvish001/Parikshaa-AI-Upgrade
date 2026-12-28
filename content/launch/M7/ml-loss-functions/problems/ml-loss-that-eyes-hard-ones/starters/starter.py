import sys
import numpy as np


def hard_first_loss(z, y, focus, share):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, focus, share = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        z = np.array(data[at:at + n], dtype=np.float64)
        at += n
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        loss, slopes = hard_first_loss(z, y, focus, share)
        print("%.8f" % loss)
        print(" ".join("%.8f" % (s + 0.0) for s in slopes))


main()
