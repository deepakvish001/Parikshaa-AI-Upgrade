import sys
import numpy as np


def careful_search(cells, start, m, greedy):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        R, C, m, greedy, r, c = (int(x) for x in data[at:at + 6])
        at += 6
        cells = np.array(data[at:at + R * C], dtype=np.int64).reshape(R, C)
        at += R * C
        lead, looked = careful_search(cells, (r, c), m, greedy)
        print(int(lead), int(looked))


main()
