import sys
import numpy as np


def move_depots(stalls, owner, depots):
    k, d = depots.shape
    count = np.bincount(owner, minlength=k)
    total = np.zeros((k, d))
    np.add.at(total, owner, stalls)
    new = depots.astype(float)
    busy = count > 0
    new[busy] = total[busy] / count[busy][:, None]
    return new


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k, d = (int(v) for v in data[at:at + 3])
        at += 3
        stalls = data[at:at + n * d].reshape(n, d)
        at += n * d
        owner = data[at:at + n]
        at += n
        depots = data[at:at + k * d].reshape(k, d)
        at += k * d
        for row in move_depots(stalls, owner, depots):
            print(" ".join("%.6f" % v for v in row))


main()
