import sys
import numpy as np


def best_sentence(table, width, longest, alpha):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, width, longest, alpha = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        table = np.array(data[at:at + V * V], dtype=np.float64).reshape(V, V)
        at += V * V
        words, score = best_sentence(table, width, longest, alpha)
        print(" ".join(str(int(x)) for x in words))
        print("%.6f" % score)


main()
