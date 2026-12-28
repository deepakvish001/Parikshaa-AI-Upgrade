import sys
import math

import numpy as np


def walk(x0, s, a, b, z, u):
    x = x0
    path = np.empty(len(z))
    for i in range(len(z)):
        y = x * math.exp(s * z[i])
        gain = (a + 1) * s * z[i] - b * (y - x)
        if math.log(u[i]) < gain:
            x = y
        path[i] = x
    kept = np.append(True, path[1:] != path[:-1]) & np.append(path[0] != x0, np.full(len(z) - 1, True))
    return path[kept]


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
