import sys
import numpy as np


def four_gaps(A, B):
    n, m = len(A), len(B)
    diff = A[:, None, :] - B[None, :, :]
    table = np.sqrt((diff ** 2).sum(axis=2))
    between = A.mean(axis=0) - B.mean(axis=0)
    ward = n * m / (n + m) * (between ** 2).sum()
    return table.min(), table.max(), np.sqrt((between ** 2).sum()), ward


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, m, d = (int(x) for x in data[at:at + 3])
        at += 3
        A = data[at:at + n * d].reshape(n, d)
        at += n * d
        B = data[at:at + m * d].reshape(m, d)
        at += m * d
        single, complete, average, ward = four_gaps(A, B)
        print("%.6f %.6f %.6f %.6f" % (single, complete, average, ward))


main()
