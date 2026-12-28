import sys
import numpy as np


def walk_slopes(grads, walks):
    rise = (grads * walks).sum(axis=1)
    length = np.full(len(rise), np.linalg.norm(walks))
    along = np.divide(rise, length, out=np.zeros(len(rise)), where=length > 0)
    steepest = np.sqrt((grads * grads).sum(axis=1))
    return along, steepest


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        grads = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        walks = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        along, steepest = walk_slopes(grads, walks)
        for i in range(n):
            print("%.6f %.6f" % (along[i], steepest[i]))


main()
