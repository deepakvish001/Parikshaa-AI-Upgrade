import sys
import numpy as np


def trace_lamps(spots, marks, k):
    return np.zeros(len(spots), dtype=np.int64)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, marked, per, lost = map(int, data[at + 2:at + 6])
        at += 6
        n = k * per + lost
        table = np.array(data[at:at + 3 * n], dtype=np.float64).reshape(n, 3)
        at += 3 * n
        print(*[int(x) for x in trace_lamps(table[:, :2], table[:, 2].astype(np.int64), k)])


main()
