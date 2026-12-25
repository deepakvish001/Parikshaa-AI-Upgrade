import sys
import numpy as np


def ride_table(height, low, high):
    h = height[np.newaxis, :]
    return (h >= low[:, np.newaxis]) & (h <= high[:, np.newaxis])


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    pos = 1
    for _ in range(int(data[0])):
        m, n = int(data[pos]), int(data[pos + 1])
        pos += 2
        height = data[pos:pos + m].copy()
        pos += m
        low = data[pos:pos + n].copy()
        pos += n
        high = data[pos:pos + n].copy()
        pos += n
        keep = (height.copy(), low.copy(), high.copy())
        table = ride_table(height, low, high)
        if not all(np.array_equal(a, b) for a, b in zip(keep, (height, low, high))):
            print("input changed")
        if table.shape != (m, n) or table.dtype != bool:
            print("wrong shape or dtype")
        for row in table.tolist():
            print("".join("1" if v else "0" for v in row))


main()
