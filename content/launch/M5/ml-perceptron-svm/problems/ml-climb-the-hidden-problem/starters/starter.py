import sys
import numpy as np


def climb(X, y, cap_leak, cap_sound, K):
    # TODO: return the (K, 3) array of P, D and gap, and the last w
    return np.zeros((K, 3)), np.zeros(X.shape[1])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K = (int(v) for v in data[at:at + 3])
        cap_leak, cap_sound = float(data[at + 3]), float(data[at + 4])
        at += 5
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        report, w = climb(table[:, :d].copy(), table[:, d].copy(), cap_leak, cap_sound, K)
        for row in report:
            print(" ".join("%.9f" % (v + 0.0) for v in row))
        print(" ".join("%.9f" % (v + 0.0) for v in w))


main()
