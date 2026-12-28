import sys
import numpy as np


def root_and_mix(S, b):
    return None, 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        S = data[at:at + n * n].reshape(n, n).copy()
        at += n * n
        b = data[at:at + n].copy()
        at += n
        L, w = root_and_mix(S, b)
        if L is None:
            print("stuck %d" % w)
        else:
            print("root")
            for row in L:
                print(" ".join("%.6f" % v for v in row))
            print(" ".join("%.6f" % v for v in w))


main()
