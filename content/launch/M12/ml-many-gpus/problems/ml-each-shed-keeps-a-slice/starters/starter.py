import sys
import numpy as np


def train_in_slices(w, grads, lr, b1, b2, eps, clip):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, P, N = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lr, b1, b2, eps, clip = [float(x) for x in data[at + 3:at + 8]]
        at += 8
        w = np.array(data[at:at + N], dtype=np.float64)
        at += N
        grads = np.array(data[at:at + K * P * N], dtype=np.float64).reshape(K, P, N)
        at += K * P * N
        w, lengths, kept, sent = train_in_slices(w, grads, lr, b1, b2, eps, clip)
        print(" ".join("%.6f" % x for x in w))
        print(" ".join("%.6f" % x for x in lengths))
        for a, b in zip(kept, sent):
            print(int(a), int(b))


main()
