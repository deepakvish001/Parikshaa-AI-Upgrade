import sys
import numpy as np


def three_f1_averages(truth, guess, k):
    true = np.bincount(truth, minlength=k)
    guessed = np.bincount(guess, minlength=k)
    hits = np.bincount(truth[truth == guess], minlength=k)
    both = true + guessed
    counts = np.arange(k) <= max(truth.max(), guess.max())
    f1 = 2 * hits / np.maximum(both, 1)
    macro = f1[counts].mean()
    micro = 2 * hits.sum() / both.sum()
    weighted = (true * f1).sum() / true.sum()
    return macro, micro, weighted


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        truth = np.array(data[at:at + n], dtype=np.int64)
        at += n
        guess = np.array(data[at:at + n], dtype=np.int64)
        at += n
        print("%.6f %.6f %.6f" % tuple(three_f1_averages(truth, guess, k)))


main()
