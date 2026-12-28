import sys
import numpy as np


def train(w, grads, lr, beta1, beta2, eps, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, R, rep, k = (int(x) for x in data[at:at + 4])
        lr, beta1, beta2, eps = (float(x) for x in data[at + 4:at + 8])
        at += 8
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        rows = np.array(data[at:at + R * d], dtype=np.float64).reshape(R, d)
        at += R * d
        final, lengths = train(w, np.tile(rows, (rep, 1)), lr, beta1, beta2, eps, k)
        print(" ".join("%.7f" % x for x in final))
        print(" ".join("%.7f" % x for x in lengths))


main()
