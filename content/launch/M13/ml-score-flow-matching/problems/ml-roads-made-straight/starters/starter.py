import sys
import numpy as np


def roads_before_after(m0, m1, S00, S11, S01, q, M, K):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        d, M, K, q = take(4)
        d, M, K = int(d), int(M), int(K)
        m0, m1 = take(d), take(d)
        S00, S11, S01 = take(d, d), take(d, d), take(d, d)
        out = roads_before_after(m0, m1, S00, S11, S01, float(q), M, K)
        print(" ".join("%.6f" % v for v in out))


main()
