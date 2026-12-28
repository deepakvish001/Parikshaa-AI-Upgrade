import sys
import numpy as np


def seed_chances(z):
    z = np.clip(z, -500, 500)
    log_yes = -np.logaddexp(0.0, -z)
    log_no = -np.logaddexp(0.0, z)
    return np.exp(log_yes), log_yes, log_no


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        z = np.array(data[at + 1:at + 1 + n], dtype=np.float64)
        at += 1 + n
        for row in seed_chances(z):
            print(" ".join("%.6f" % v for v in row))


main()
