import sys
import numpy as np


def hopeful_visits(marks, c):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, rounds, c = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        marks = np.array(data[at:at + k * rounds], dtype=np.int64).reshape(k, rounds)
        at += k * rounds
        picks, regret = hopeful_visits(marks, c)
        print(" ".join(str(int(p) + 1) for p in picks))
        print("%d" % regret)


main()
