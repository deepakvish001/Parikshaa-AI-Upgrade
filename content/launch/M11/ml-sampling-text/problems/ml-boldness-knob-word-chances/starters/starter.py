import sys
import numpy as np


def word_chances(scores, temps):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        temps = np.array(data[at:at + k], dtype=np.float64)
        at += k
        for row in word_chances(scores, temps):
            print(" ".join("%.6f" % x for x in row))


main()
