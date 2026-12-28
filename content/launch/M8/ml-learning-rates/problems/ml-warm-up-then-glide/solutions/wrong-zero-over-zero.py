import sys
import numpy as np


def glide_rates(base, floor, warm, last, steps):
    climb = base * steps / np.float64(warm)
    p = np.clip((steps - warm) / (last - warm), 0.0, 1.0)
    down = floor + (base - floor) * (1.0 + np.cos(np.pi * p)) / 2.0
    return np.where(steps <= warm, climb, down)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        q, base, floor = int(data[at]), float(data[at + 1]), float(data[at + 2])
        warm, last = int(data[at + 3]), int(data[at + 4])
        at += 5
        steps = np.array(data[at:at + q], dtype=np.int64)
        at += q
        rates = glide_rates(base, floor, warm, last, steps)
        print(" ".join("%.12f" % x for x in rates))


main()
