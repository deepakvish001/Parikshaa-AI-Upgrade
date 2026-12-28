import sys
import numpy as np


def what_was_lost(grads, k, w_stop, log, lr, b1, b2, eps):
    return 0, 1.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, s, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lr, b1, b2, eps = (float(x) for x in data[at + 3:at + 7])
        at += 7
        size = (k + s + 1 + s) * d
        table = np.array(data[at:at + size], dtype=np.float64).reshape(-1, d)
        at += size
        given = [table[:k + s].copy(), table[k + s].copy(), table[k + s + 1:].copy()]
        before = [a.copy() for a in given]
        code, hop = what_was_lost(given[0], k, given[1], given[2], lr, b1, b2, eps)
        if not all(np.array_equal(a, b) for a, b in zip(before, given)):
            print("an input was changed")
        print(int(code), "%.8f" % hop)


main()
