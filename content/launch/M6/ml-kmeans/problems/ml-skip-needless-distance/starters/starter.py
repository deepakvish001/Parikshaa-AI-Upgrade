import sys
import numpy as np


def fewer_looks(X, C, rounds):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, d, rounds = (int(v) for v in data[at:at + 4])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        C = np.array(data[at:at + k * d], dtype=np.float64).reshape(k, d)
        at += k * d
        depots, looks = fewer_looks(X, C, rounds)
        print(looks)
        for c in depots:
            print(" ".join("%.6f" % (v + 0.0) for v in c))


main()
