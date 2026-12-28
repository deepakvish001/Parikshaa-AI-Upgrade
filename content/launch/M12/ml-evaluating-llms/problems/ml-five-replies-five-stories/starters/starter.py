import sys
import numpy as np


def hold_back(logp, entail, line, right, goal):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        q, r, line, goal = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        block = data[at:at + q * (1 + r + r * r)].reshape(q, 1 + r + r * r)
        at += block.size
        right = block[:, 0].astype(np.int64)
        logp = block[:, 1:1 + r].copy()
        entail = block[:, 1 + r:].reshape(q, r, r).copy()
        doubt, find, shown = hold_back(logp, entail, line, right, goal)
        print(" ".join("%.9f" % d for d in doubt))
        print("%.9f %d" % (find, shown))


main()
