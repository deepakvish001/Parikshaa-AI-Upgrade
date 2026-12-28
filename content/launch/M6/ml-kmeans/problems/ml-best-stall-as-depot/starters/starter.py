import sys
import numpy as np


def best_swap(stalls, depots):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        stalls = data[at:at + 2 * n].reshape(n, 2)
        at += 2 * n
        print(*[int(v) for v in best_swap(stalls, data[at:at + k])])
        at += k


main()
