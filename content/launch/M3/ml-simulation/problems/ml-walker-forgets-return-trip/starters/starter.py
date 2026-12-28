import sys
import math

import numpy as np


def walk(x0, s, a, b, z, u):
    x = x0
    path = []
    for step, coin in zip(z, u):
        y = x * math.exp(s * step)
        gain = a * math.log(y / x) - b * (y - x)
        if math.log(coin) < gain:
            x = y
            path.append(x)
    return np.array(path)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        x0, s, a, b = (float(v) for v in data[at + 1:at + 5])
        at += 5
        z = np.array(data[at:at + n], dtype=np.float64)
        at += n
        u = np.array(data[at:at + n], dtype=np.float64)
        at += n
        path = walk(x0, s, a, b, z, u)
        if len(path) == 0:
            print(0)
        else:
            print("%d %.8f %.8f %.8f" % (len(path), np.mean(path), np.max(path), path[-1]))


main()
