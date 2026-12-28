import sys
import numpy as np


def tune_angle(a, b):
    size = np.sqrt(a @ a) * np.sqrt(b @ b)
    if size == 0:
        return 0.0, 90.0
    a /= np.sqrt(a @ a)
    b /= np.sqrt(b @ b)
    c = a @ b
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
        a_before, b_before = a.copy(), b.copy()
        c, angle = tune_angle(a, b)
        print("%.6f %.6f" % (c, angle))
        if not (np.array_equal(a, a_before) and np.array_equal(b, b_before)):
            print("the inputs were changed")


main()
