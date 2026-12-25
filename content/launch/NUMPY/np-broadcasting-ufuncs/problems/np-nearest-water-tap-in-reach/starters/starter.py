import sys
import numpy as np


def nearest_tap(stalls, taps, reach):
    # TODO: return (index, dist2), two integer arrays of shape (m,)
    return None


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    pos = 1
    for _ in range(int(data[0])):
        m, n = int(data[pos]), int(data[pos + 1])
        pos += 2
        stalls = data[pos:pos + 2 * m].reshape(m, 2).astype(np.int32)
        pos += 2 * m
        rows = data[pos:pos + 3 * n].reshape(n, 3)
        pos += 3 * n
        taps = rows[:, :2].astype(np.int32)
        reach = rows[:, 2].astype(np.int32)
        keep = (stalls.copy(), taps.copy(), reach.copy())
        index, dist2 = nearest_tap(stalls, taps, reach)
        if not all(np.array_equal(a, b) for a, b in zip(keep, (stalls, taps, reach))):
            print("input changed")
        for a, b in zip(index.tolist(), dist2.tolist()):
            print(a, b)


main()
