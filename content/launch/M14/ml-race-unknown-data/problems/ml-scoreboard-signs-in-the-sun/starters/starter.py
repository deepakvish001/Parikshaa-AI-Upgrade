import sys
import numpy as np


def name_signs(old, names, new):
    return np.zeros(len(new), dtype=int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, p, q = (int(x) for x in data[at + 2:at + 5])
        at += 5
        n = k * p
        block = np.array(data[at:at + n * 197], dtype=np.float64).reshape(n, 197)
        at += n * 197
        new = np.array(data[at:at + q * 196], dtype=np.float64).reshape(q, 14, 14)
        at += q * 196
        got = name_signs(block[:, 1:].reshape(n, 14, 14), block[:, 0].astype(np.int64), new)
        print(" ".join(str(int(x)) for x in got))


main()
