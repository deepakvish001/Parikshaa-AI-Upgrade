import sys
import numpy as np


def predict_new(old, answer, new):
    return np.zeros(len(new), dtype=np.int64)


def main():
    data = sys.stdin.read().split()
    at = 2
    for _ in range(int(data[0])):
        n, u, d = (int(w) for w in data[at:at + 3])
        at += 3
        old = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        answer = np.array(data[at:at + n], dtype=np.int64)
        at += n
        new = np.array(data[at:at + u * d], dtype=np.float64).reshape(u, d)
        at += u * d
        print(" ".join("%d" % p for p in predict_new(old, answer, new)))


main()
