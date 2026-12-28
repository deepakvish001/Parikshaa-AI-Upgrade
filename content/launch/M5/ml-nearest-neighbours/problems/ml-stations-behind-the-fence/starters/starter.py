import sys
import numpy as np
from bisect import insort


def stations_by_tree(S, Q, k):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, d, k = (int(x) for x in data[at:at + 4])
        at += 4
        S = data[at:at + n * d].reshape(n, d).copy()
        at += n * d
        Q = data[at:at + m * d].reshape(m, d).copy()
        at += m * d
        ids, visited = stations_by_tree(S, Q, k)
        for row, v in zip(ids, visited):
            print(*(int(i) for i in row), int(v))


main()
