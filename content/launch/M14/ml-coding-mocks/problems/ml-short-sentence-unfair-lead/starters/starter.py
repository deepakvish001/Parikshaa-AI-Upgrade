import sys
import numpy as np


def best_lines(table, beam, longest, alpha):
    return [([0], 0.0)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        size, beam, longest, alpha = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        table = np.array(data[at:at + size * size], dtype=np.float64).reshape(size, size)
        at += size * size
        lines = best_lines(table, beam, longest, alpha)
        print(len(lines))
        for words, score in lines:
            print("%.6f %s" % (score, " ".join(map(str, words))))


main()
