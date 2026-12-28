import sys
import numpy as np


def real_life_chances(chance, trained, real):
    seen = trained > 0
    factor = np.where(seen, real, 0.0) / np.where(seen, trained, 1.0)
    weighted = chance * factor
    total = weighted.sum(axis=1, keepdims=True)
    empty = total == 0
    return np.where(empty, real, weighted / np.where(empty, 1.0, total))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        trained, real = data[at:at + k], data[at + k:at + 2 * k]
        at += 2 * k
        chance = data[at:at + n * k].reshape(n, k)
        at += n * k
        for row in real_life_chances(chance, trained, real).tolist():
            print(" ".join("%.6f" % x for x in row))


main()
