import sys
import numpy as np


def believed_delays(train, delay, g, usual, spread, noise):
    count = np.bincount(train, minlength=g)
    total = np.bincount(train, weights=delay - usual, minlength=g)
    pull = (noise / spread) ** 2
    trust = np.where(count > 0, 1 / (1 + pull), 0.0)
    best = usual + trust * total / np.maximum(count, 1)
    return best, trust


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, g = int(data[at]), int(data[at + 1])
        usual, spread, noise = (float(x) for x in data[at + 2:at + 5])
        at += 5
        train = np.array(data[at:at + n], dtype=np.int64)
        at += n
        delay = np.array(data[at:at + n], dtype=np.float64)
        at += n
        best, trust = believed_delays(train, delay, g, usual, spread, noise)
        print(" ".join("%.6f" % x for x in best))
        print(" ".join("%.6f" % x for x in trust))


main()
