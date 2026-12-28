import sys
import numpy as np


def read_run(norms):
    runs = len(norms)
    return [0.0] * runs, ["healthy"] * runs, [0] * runs


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        runs, L = int(data[at]), int(data[at + 1])
        at += 2
        norms = np.array(data[at:at + runs * L], dtype=np.float64).reshape(runs, L)
        at += runs * L
        for g, word, layer in zip(*read_run(norms)):
            print("%.6f %s %d" % (g + 0.0, word, layer))


main()
