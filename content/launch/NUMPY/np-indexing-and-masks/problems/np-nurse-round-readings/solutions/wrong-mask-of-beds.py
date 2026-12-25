import sys
import numpy as np


def round_readings(temps, beds):
    seen = np.zeros(len(temps), dtype=bool)
    seen[beds - 1] = True
    return temps[seen]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    pos = 1
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        temps = data[pos:pos + n].copy()
        pos += n
        beds = data[pos:pos + k].copy()
        pos += k
        keep_t, keep_b = temps.copy(), beds.copy()
        got = round_readings(temps, beds)
        if not (np.array_equal(temps, keep_t) and np.array_equal(beds, keep_b)):
            print("input changed")
            continue
        print(*np.asarray(got).tolist())


main()
