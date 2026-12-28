import sys
import numpy as np


def seed_chances(z):
    p = np.clip(1 / (1 + np.exp(-z)), 1e-15, 1 - 1e-15)
    return p, np.log(p), np.log(1 - p)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        z = np.array(data[at + 1:at + 1 + n], dtype=np.float64)
        at += 1 + n
        for row in seed_chances(z):
            print(" ".join("%.9f" % v for v in row))


main()
