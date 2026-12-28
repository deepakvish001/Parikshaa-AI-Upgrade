import sys
import numpy as np


def best_of(rewards, weights, n, mark):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, mark = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        rewards = np.array(data[at:at + m], dtype=np.int64)
        at += m
        weights = np.array(data[at:at + m], dtype=np.int64)
        at += m
        q, value, kl, least = best_of(rewards, weights, n, mark)
        print(" ".join("%.9f" % x for x in q))
        print("%.9f %.9f %d" % (value, kl, least))


main()
