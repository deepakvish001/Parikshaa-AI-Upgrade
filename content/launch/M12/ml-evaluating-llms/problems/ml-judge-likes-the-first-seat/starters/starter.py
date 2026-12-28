import sys
import numpy as np


def judge_report(round1, round2):
    zero = np.zeros(len(round1))
    return zero, zero, zero, zero, zero


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        judges, n = int(data[at]), int(data[at + 1])
        at += 2
        both = data[at:at + 2 * judges * n].reshape(2, judges, n)
        at += 2 * judges * n
        for row in zip(*judge_report(both[0], both[1])):
            print("%d %d %d %.6f %.6f" % tuple(row))


main()
