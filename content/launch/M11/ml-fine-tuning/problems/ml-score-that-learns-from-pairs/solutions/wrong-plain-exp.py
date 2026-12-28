import sys
import numpy as np


def pair_lesson(good, bad, w):
    diff = good - bad
    m = diff @ w
    loss = np.log(1.0 + np.exp(-m)).mean()
    accuracy = ((m > 0) + 0.5 * (m == 0)).mean()
    wrong = np.exp(-np.logaddexp(0.0, m))
    grad = -(wrong @ diff) / len(m)
    return loss, accuracy, grad


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        both = np.array(data[at:at + 2 * n * d], dtype=np.float64).reshape(n, 2, d)
        at += 2 * n * d
        loss, accuracy, grad = pair_lesson(both[:, 0].copy(), both[:, 1].copy(), w)
        print("%.8f %.8f" % (loss, accuracy))
        print(" ".join("%.8f" % (x + 0.0) for x in grad))


main()
