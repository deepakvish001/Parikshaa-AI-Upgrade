import sys
import numpy as np


def regret_log(means, picks, rewards):
    gaps = max(0.0, means.max()) - means[picks]
    total = np.cumsum(gaps)
    return total, total / np.arange(1, len(picks) + 1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, n = int(data[at]), int(data[at + 1])
        at += 2
        means = np.array(data[at:at + k], dtype=np.float64)
        at += k
        picks = np.array(data[at:at + n], dtype=np.int64)
        at += n
        rewards = np.array(data[at:at + n], dtype=np.float64)
        at += n
        total, rate = regret_log(means, picks, rewards)
        print(" ".join("%.6f" % x for x in total))
        print(" ".join("%.6f" % x for x in rate))


main()
