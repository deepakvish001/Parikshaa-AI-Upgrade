import sys
import numpy as np


def arrow_lesson(photos, sigmas, pick, level, E, S):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(kind, *shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=kind).reshape(shape)

    for _ in range(int(data[0])):
        m, d, L, b = [int(v) for v in data[at:at + 4]]
        at += 4
        sigmas, photos = take(np.float64, L), take(np.float64, m, d)
        pick, level = take(np.int64, b), take(np.int64, b)
        E, S = take(np.float64, b, d), take(np.float64, b, d)
        table, clean = arrow_lesson(photos, sigmas, pick, level, E, S)
        for row in table:
            print("%.6f %.6f" % (row[0], row[1]))
        for row in clean:
            print(" ".join("%.6f" % v for v in row))


main()
