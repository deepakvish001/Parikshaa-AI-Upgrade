import sys
import numpy as np


def learn_and_tell(X, y, Xv, yv, Xnew):
    return np.zeros(len(Xnew), dtype=int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, v, m = [int(x) for x in data[at + 1:at + 4]]
        at += 4
        pots = np.array(data[at:at + 11 * (n + v)], dtype=np.float64).reshape(n + v, 11)
        at += 11 * (n + v)
        new = np.array(data[at:at + 10 * m], dtype=np.float64).reshape(m, 10)
        at += 10 * m
        out = learn_and_tell(pots[:n, :10], pots[:n, 10], pots[n:, :10], pots[n:, 10], new)
        print(" ".join(str(int(x)) for x in out))


main()
