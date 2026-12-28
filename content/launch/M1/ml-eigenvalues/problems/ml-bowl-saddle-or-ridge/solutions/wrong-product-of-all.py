import sys
import numpy as np


def shape_of(M):
    own = np.linalg.eigvalsh((M + M.T) / 2)
    low, high = own[0], own[-1]
    near = 0.000001
    if np.prod(np.sign(own)) > 0 and high > near:
        return "bowl"
    if high < -near:
        return "peak"
    if low < -near and high > near:
        return "saddle"
    if high > near:
        return "valley"
    return "ridge" if low < -near else "flat"


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        print(shape_of(data[at:at + n * n].reshape(n, n)))
        at += n * n


main()
