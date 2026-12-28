import sys
import numpy as np


def best_cut(age, fault, k, min_part):
    n = len(age)
    order = np.argsort(age, kind="stable")
    a = age[order]
    ones = np.zeros((n, k))
    ones[np.arange(n), fault[order]] = 1
    counts = np.cumsum(ones, axis=0)
    whole = counts[-1]
    n_left = np.arange(1, n)
    n_right = n - n_left
    left = counts[:-1]
    right = whole - left
    mix_left = 1 - np.sum(left ** 2, axis=1) / n_left ** 2
    mix_right = 1 - np.sum(right ** 2, axis=1) / n_right ** 2
    score = (n_left * mix_left + n_right * mix_right) / n
    allowed = (a[1:] > a[:-1]) & (n_left >= min_part) & (n_right >= min_part)
    if not allowed.any():
        return -1, 1 - np.sum((whole / n) ** 2)
    score = np.where(allowed, score, np.inf)
    i = n - 2 - int(np.argmax((score <= score.min() + 1e-9)[::-1]))
    return (a[i] + a[i + 1]) / 2, score[i]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, min_part = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        age = np.array(data[at:at + n], dtype=np.float64)
        at += n
        fault = np.array(data[at:at + n], dtype=np.int64)
        at += n
        cut, score = best_cut(age, fault, k, min_part)
        print("%.6f %.6f" % (cut, score))


main()
