import sys
import numpy as np


def look_back(a, tail, F, f):
    return a, tail


def scan(x, h, p):
    return x, h, np.ones(x.shape)


def block(X, state, p):
    return X, state, np.ones((len(X), len(p["F"])))


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        n = int(np.prod(shape))
        out = np.array(data[at:at + n], dtype=np.float64).reshape(shape)
        at += n
        return out

    for _ in range(int(data[0])):
        D, E, N, K, Q, P = (int(x) for x in take(6))
        lengths = [int(x) for x in take(P)]
        p = {"Win": take(D, 2 * E), "F": take(E, K), "f": take(E), "Wx": take(E, Q + 2 * N), "Wd": take(Q, E),
             "w": take(E), "G": take(E, N), "s": take(E), "Wout": take(E, D)}
        state = (np.zeros((K - 1, E)), np.zeros((E, N)))
        for length in lengths:
            out, state, step = block(take(length, D), state, p)
            row = [step.mean(), np.sqrt((state[1] ** 2).sum())] + list(out[-1])
            print(" ".join("%.8f" % x for x in row))


main()
