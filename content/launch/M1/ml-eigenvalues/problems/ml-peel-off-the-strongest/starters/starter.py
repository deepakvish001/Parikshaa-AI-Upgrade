import sys
import numpy as np


def loudest(table):
    """An eigenvector for the eigenvalue of largest size. Its largest entry is 1 or -1."""
    v = np.random.default_rng(7).normal(size=len(table))
    for _ in range(400):
        v = table @ v
        v = v / np.abs(v).max()
    return v


def tidy(v):
    """The same direction with length 1 and the sign the engineer wants."""
    v = v / np.linalg.norm(v)
    return v * np.sign(v[np.argmax(np.abs(v) > 0.001)])


def strongest_tunes(S, k):
    # the program the engineer sent back
    rest = S
    numbers, tunes, left = [], [], []
    for _ in range(k):
        v = loudest(rest)
        numbers.append(v @ rest @ v / (v @ v))
        tunes.append(tidy(v))
        rest -= np.outer(v, v)
        left.append((rest ** 2).sum())
    return np.array(numbers), np.array(tunes), np.array(left)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        S = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        kept = S.copy()
        numbers, tunes, left = strongest_tunes(S, k)
        for number, rest, tune in zip(numbers, left, tunes):
            row = np.round(np.concatenate(([number, rest], tune)), 9) + 0.0
            print(" ".join("%.9f" % v for v in row))
        if not np.array_equal(S, kept):
            print("the inputs were changed")


main()
