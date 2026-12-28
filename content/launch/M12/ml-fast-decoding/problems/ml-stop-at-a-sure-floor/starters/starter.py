import sys
import numpy as np


def leave_early(H, W, line):
    return 0.0, 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        L, n, d, V = (int(x) for x in data[at:at + 4])
        line = float(data[at + 4])
        at += 5
        H = data[at:at + L * n * d].reshape(L, n, d)
        at += L * n * d
        W = data[at:at + d * V].reshape(d, V)
        at += d * V
        layers, agree = leave_early(H, W, line)
        print("%.6f %.6f" % (layers, agree))


main()
