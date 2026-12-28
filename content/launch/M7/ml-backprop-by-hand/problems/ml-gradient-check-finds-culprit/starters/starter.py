import sys
import numpy as np


def find_culprit(X, Y, params, claimed, eps, limit):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        out = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return out

    for _ in range(int(data[0])):
        n, d, h, k = (int(v) for v in data[at:at + 4])
        eps, limit = float(data[at + 4]), float(data[at + 5])
        at += 6
        X, Y = take(n, d), take(n, k)
        params = {"W1": take(d, h), "b1": take(h), "W2": take(h, k), "b2": take(k)}
        claimed = {"W1": take(d, h), "b1": take(h), "W2": take(h, k), "b2": take(k)}
        name, place, error = find_culprit(X, Y, params, claimed, eps, limit)
        print(name, *place, "%.6f" % error)


main()
