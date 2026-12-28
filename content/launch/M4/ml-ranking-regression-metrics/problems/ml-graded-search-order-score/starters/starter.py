import sys
import numpy as np


def order_score(scores, grades, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        q, m, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        scores = np.array(data[at:at + q * m], dtype=np.float64).reshape(q, m)
        at += q * m
        grades = np.array(data[at:at + q * m], dtype=np.int64).reshape(q, m)
        at += q * m
        real, share = order_score(scores, grades, k)
        out += ["%.6f %.6f" % (real[i], share[i]) for i in range(q)]
    print("\n".join(out))


main()
