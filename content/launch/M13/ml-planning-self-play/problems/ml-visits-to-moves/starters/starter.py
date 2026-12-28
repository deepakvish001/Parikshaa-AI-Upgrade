import sys
import numpy as np


def root_policy(prior, noise, legal, visits, eps, tau):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, A, eps = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        tau = np.array(data[at:at + B], dtype=np.float64)
        at += B
        prior, noise = np.array(data[at:at + 2 * B * A], dtype=np.float64).reshape(2, B, A)
        at += 2 * B * A
        legal, visits = np.array(data[at:at + 2 * B * A], dtype=np.int64).reshape(2, B, A)
        at += 2 * B * A
        mixed, chance = root_policy(prior, noise, legal, visits, eps, tau)
        for table in (mixed, chance):
            for row in table:
                print(" ".join("%.6f" % x for x in row))


main()
