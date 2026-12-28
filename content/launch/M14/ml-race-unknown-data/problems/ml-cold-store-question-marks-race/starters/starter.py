import sys
import numpy as np


def spoil_chance(train, label, fresh):
    # TODO: your code here
    return np.zeros(len(fresh))


def main():
    data = sys.stdin.read().replace("?", "nan").split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at + 2:at + 5])
        at += 5
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        fresh = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        chance = spoil_chance(table[:, :d].copy(), table[:, d].astype(np.int64), fresh)
        print(" ".join("%.6f" % v for v in chance))


main()
