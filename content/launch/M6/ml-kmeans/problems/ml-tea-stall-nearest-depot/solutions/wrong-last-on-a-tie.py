import sys
import numpy as np


def nearest_depot(stalls, depots):
    gap = stalls[:, None, :] - depots[None, :, :]
    table = (gap ** 2).sum(axis=2)
    return table.shape[1] - 1 - table[:, ::-1].argmin(axis=1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        stalls = data[at:at + 2 * n].reshape(n, 2)
        at += 2 * n
        depots = data[at:at + 2 * k].reshape(k, 2)
        at += 2 * k
        print(*[int(j) for j in nearest_depot(stalls, depots)])


main()
