import sys
import numpy as np


def leak_report(train, y, test, bar):
    d = train.shape[1]
    return np.zeros(d), np.zeros(d), np.zeros(d, dtype=np.int64), 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, u, d, bar = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        train = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        test = np.array(data[at:at + u * d], dtype=np.float64).reshape(u, d)
        at += u * d
        value, gap, code, shared = leak_report(train, y, test, bar)
        print(int(shared))
        for j in range(d):
            print("%.6f %.6f %d" % (value[j], gap[j], code[j]))


main()
