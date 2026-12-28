import sys
import numpy as np


def fever_shares(patients, rates):
    fevers = patients * rates
    total = fevers.sum()
    if total == 0:
        return 0.0, np.zeros(len(patients))
    return total / patients.sum(), rates / rates.sum()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        patients = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
        rates = np.array(data[at + 1 + n:at + 1 + 2 * n], dtype=np.float64)
        at += 1 + 2 * n
        rate, shares = fever_shares(patients, rates)
        print("%.6f" % rate)
        print(" ".join("%.6f" % s for s in shares))


main()
