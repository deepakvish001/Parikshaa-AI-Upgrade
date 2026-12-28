import sys
import numpy as np


def best_cut(age, fault, k, min_part):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, min_part = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        age = np.array(data[at:at + n], dtype=np.float64)
        at += n
        fault = np.array(data[at:at + n], dtype=np.int64)
        at += n
        cut, score = best_cut(age, fault, k, min_part)
        print("%.6f %.6f" % (cut, score))


main()
