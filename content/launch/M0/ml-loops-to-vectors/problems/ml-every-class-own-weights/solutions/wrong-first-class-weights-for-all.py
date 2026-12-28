import sys
import numpy as np


def final_scores(marks, weights, value):
    skills = np.einsum("bnd,dk->bnk", marks, weights[0])
    return np.einsum("bnk,bk->bn", skills, value)


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return part

    for _ in range(int(data[0])):
        b, n, d, k = [int(v) for v in take(4)]
        final = final_scores(take(b, n, d), take(b, d, k), take(b, k))
        for row in final:
            print(" ".join("%.4f" % (v + 0.0) for v in row))


main()
