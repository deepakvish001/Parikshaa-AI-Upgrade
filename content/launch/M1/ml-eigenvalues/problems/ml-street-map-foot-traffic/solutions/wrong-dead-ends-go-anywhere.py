import sys
import numpy as np


def crowd_at_corners(n, start, end, width, bus, stay, walkers):
    out = np.bincount(start, weights=width, minlength=n)
    carry = stay * width / out[start]
    bus = bus / bus.sum()
    crowd = walkers * bus
    for _ in range(1000):
        after = np.bincount(end, weights=carry * crowd[start], minlength=n)
        after = after + (1 - stay) * walkers * bus
        after = after + (walkers - after.sum()) / n
        moved = np.abs(after - crowd).sum()
        crowd = after
        if moved <= 1e-15 * walkers:
            break
    return crowd


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, stay, walkers = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        bus = np.array(data[at:at + n], dtype=np.float64)
        at += n
        streets = np.array(data[at:at + 3 * m], dtype=np.int64).reshape(m, 3)
        at += 3 * m
        crowd = crowd_at_corners(n, streets[:, 0], streets[:, 1], streets[:, 2], bus, stay, walkers)
        print(" ".join("%.9f" % v for v in np.round(crowd, 9) + 0.0))


main()
