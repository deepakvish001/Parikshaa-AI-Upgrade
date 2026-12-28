import sys
import numpy as np


def train(X, y, group, step, a, b, c, rounds):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, rounds = (int(x) for x in data[at:at + 3])
        step, a, b, c = (float(x) for x in data[at + 3:at + 7])
        at += 7
        group = np.array(data[at:at + d], dtype=np.int64)
        at += d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        w, cost = train(X, y, group, step, a, b, c, rounds)
        print(" ".join("%.9f" % x for x in w))
        print("%.9f" % cost)


main()
