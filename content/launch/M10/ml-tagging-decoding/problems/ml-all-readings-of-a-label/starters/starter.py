import sys
import numpy as np


def label_log_chance(logp, label):
    return -np.inf


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, K, L = (int(x) for x in data[at:at + 3])
        at += 3
        label = np.array(data[at:at + L], dtype=np.int64)
        at += L
        logp = np.array(data[at:at + T * K], dtype=np.float64).reshape(T, K)
        at += T * K
        answer = float(label_log_chance(logp, label))
        print("impossible" if answer == -np.inf else "%.6f" % answer)


main()
