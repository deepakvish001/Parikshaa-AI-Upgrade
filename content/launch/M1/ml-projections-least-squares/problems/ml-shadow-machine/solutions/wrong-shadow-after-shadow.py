import sys
import numpy as np


def closest_pictures(inks, wanted):
    q, _ = np.linalg.qr(inks)
    s = wanted
    for a in inks.T:
        s = np.outer(s @ a / (a @ a), a)
    return s, (q * q).sum()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, k, count = (int(v) for v in data[at:at + 3])
        at += 3
        inks = np.array(data[at:at + m * k], dtype=np.float64).reshape(m, k)
        at += m * k
        wanted = np.array(data[at:at + count * m], dtype=np.float64).reshape(count, m)
        at += count * m
        shadows, diagonal = closest_pictures(inks, wanted)
        print("%.6f" % diagonal)
        for row in np.asarray(shadows).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
