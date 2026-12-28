import sys
import numpy as np


def belt_times(k, a, B, c, sizes):
    if k == 1:
        return np.zeros(len(sizes)), np.zeros(len(sizes)), 0.0
    R = (k - 1).bit_length()
    knock_mb = 2 * R / B + 2 * R * c
    circle_mb = (k - 1) / k * (2 / B + 2 * c)
    knock = 2 * R * a + knock_mb * sizes
    circle = 2 * (k - 1) * a + circle_mb * sizes
    switch = 2 * a * (k - 1 - R) / (knock_mb - circle_mb)
    return knock, circle, switch


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        k, m = int(data[at]), int(data[at + 1])
        a, B, c = (float(v) for v in data[at + 2:at + 5])
        at += 5
        sizes = np.array(data[at:at + m], dtype=np.float64)
        at += m
        knock, circle, switch = belt_times(k, a, B, c, sizes)
        out += ["%.6f %.6f" % pair for pair in zip(knock, circle)]
        out.append("%.6f" % switch)
    print("\n".join(out))


main()
