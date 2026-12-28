import sys
import numpy as np


def shortest_ditches(a, b, farms):
    way = b - a
    size = float(way @ way)
    if size == 0:
        place = np.zeros(len(farms))
    else:
        place = (farms - a) @ way / np.sqrt(size)
    place = np.clip(place, 0.0, 1.0)
    feet = a + place[:, None] * way
    total = np.sqrt(((farms - feet) ** 2).sum(axis=1)).sum()
    return feet, total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        v = np.array(data[at + 1:at + 5 + 2 * n], dtype=np.float64)
        at += 5 + 2 * n
        feet, total = shortest_ditches(v[:2], v[2:4], v[4:].reshape(n, 2))
        print("%.6f" % total)
        print("\n".join("%.6f %.6f" % (x, y) for x, y in feet))


main()
