import sys
import numpy as np


def locate_poles(cams, marks, shown):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        cams = data[at:at + 12 * m].reshape(m, 3, 4)
        at += 12 * m
        table = data[at:at + 3 * n * m].reshape(n, m, 3)
        at += 3 * n * m
        status, places, error = locate_poles(cams, table[:, :, 1:].copy(), table[:, :, 0] == 1)
        print("\n".join("%d %.6f %.6f %.6f %.6f" % (s, p[0], p[1], p[2], e) for s, p, e in zip(status.tolist(), places.tolist(), error.tolist())))


main()
