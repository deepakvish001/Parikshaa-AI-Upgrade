import sys
import numpy as np


def rain_errors(u, v, mean, sd, n):
    # This program is broken: find what is wrong and repair it.
    distance = np.sqrt(-2 * np.log(u))
    angle = np.pi * v
    points = np.stack((distance * np.cos(angle), distance * np.sin(angle)), axis=1)
    plain = points.reshape(-1)[:n]
    return (mean + plain) * sd


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, mean, sd = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        pairs = (n + 1) // 2
        u = np.array(data[at:at + pairs], dtype=np.float64)
        at += pairs
        v = np.array(data[at:at + pairs], dtype=np.float64)
        at += pairs
        print(" ".join("%.9f" % x for x in rain_errors(u, v, mean, sd, n)))


main()
