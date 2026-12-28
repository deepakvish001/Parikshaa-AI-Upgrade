import sys
import numpy as np


def fault_chances(start, hit, false, which, rang):
    ring = np.log(hit) - np.log(false)
    quiet = np.log(1 - hit) - np.log(1 - false)
    step = np.where(rang == 1, ring[which], quiet[which])
    level = np.log(start) - np.log(1 - start) + np.cumsum(step)
    return np.exp(-np.logaddexp(0.0, -level))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        start, s, n = float(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        hit = np.array(data[at:at + s], dtype=np.float64)
        false = np.array(data[at + s:at + 2 * s], dtype=np.float64)
        at += 2 * s
        which = np.array(data[at:at + n], dtype=np.int64)
        rang = np.array(data[at + n:at + 2 * n], dtype=np.int64)
        at += 2 * n
        print(" ".join("%.6f" % x for x in fault_chances(start, hit, false, which, rang)))


main()
