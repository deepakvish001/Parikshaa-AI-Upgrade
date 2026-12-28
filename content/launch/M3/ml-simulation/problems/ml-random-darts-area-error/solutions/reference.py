import sys
import numpy as np


def guess_area(f, a, b, u):
    heights = f(a + (b - a) * u)
    width = b - a
    return width * heights.mean(), width * heights.std(ddof=1) / np.sqrt(len(u))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, a, b = int(data[at]), float(data[at + 1]), float(data[at + 2])
        p, q, r, w = [float(x) for x in data[at + 3:at + 7]]
        at += 7
        u = np.array(data[at:at + n], dtype=np.float64)
        at += n
        area, error = guess_area(lambda x: p + q * x + r * np.sin(w * x), a, b, u)
        print("%.9f %.9f" % (area, error))


main()
