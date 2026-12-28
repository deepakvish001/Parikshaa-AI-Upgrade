import sys
import numpy as np


def draw_map(D):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        D = data[at:at + n * n].reshape(n, n)
        at += n * n
        points, worst = draw_map(D)
        for x, y in points:
            print("%.6f %.6f" % (x, y))
        print("%.6f" % worst)


main()
