import sys
import numpy as np


def tune_angle(a, b):
    size = np.sqrt(a @ a) * np.sqrt(b @ b)
    if size == 0:
        return 0.0, 90.0
    c = abs(a @ b) / size
    c = np.clip(c, -1.0, 1.0)
    return c, np.degrees(np.arccos(c))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        a = np.array(data[at + 1:at + 1 + n], dtype=np.float64)
        b = np.array(data[at + 1 + n:at + 1 + 2 * n], dtype=np.float64)
        at += 1 + 2 * n
        c, angle = tune_angle(a, b)
        print("%.6f %.6f" % (c, angle))


main()
