import sys
import numpy as np


def straighten_kerb(seen, camera, lens, tol, most):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, most, tol = int(data[at]), int(data[at + 1]), float(data[at + 2])
        camera = np.array(data[at + 3:at + 7], dtype=np.float64)
        lens = np.array(data[at + 7:at + 12], dtype=np.float64)
        at += 12
        seen = np.array(data[at:at + 2 * n], dtype=np.float64).reshape(n, 2)
        at += 2 * n
        straight, steps, gap = straighten_kerb(seen, camera, lens, tol, most)
        print("\n".join("%.6f %.6f %d %.6f" % (p[0], p[1], s, d) for p, s, d in zip(straight.tolist(), steps.tolist(), gap.tolist())))


main()
