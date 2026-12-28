import sys
import numpy as np


def drone_after_turns(quats, mount, points):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        k, n = int(data[at]), int(data[at + 1])
        at += 2
        quats = data[at:at + 4 * k].reshape(k, 4)
        at += 4 * k
        mount = data[at:at + 9].reshape(3, 3)
        at += 9
        points = data[at:at + 3 * n].reshape(n, 3)
        at += 3 * n
        turned, q = drone_after_turns(quats, mount, points)
        print("\n".join("%.8f %.8f %.8f" % tuple(p) for p in turned.tolist()))
        print("%.8f %.8f %.8f %.8f" % tuple(q.tolist()))


main()
