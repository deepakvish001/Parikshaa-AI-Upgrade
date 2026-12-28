import sys
import numpy as np


def step_down(w, g, rate):
    return w - rate * g / max(np.linalg.norm(g), 1e-12)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rate = int(data[at]), float(data[at + 1])
        at += 2
        w = np.array(data[at:at + n], dtype=np.float64)
        at += n
        g = np.array(data[at:at + n], dtype=np.float64)
        at += n
        new = step_down(w, g, rate)
        for row in (new, w):
            print(" ".join("%.6f" % v for v in row))


main()
