import sys
import numpy as np


def best_road(emit, move, start, end):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, K = int(data[at]), int(data[at + 1])
        at += 2
        size = 2 * K + K * K + n * K
        v = np.array(data[at:at + size], dtype=np.float64)
        at += size
        start, end = v[:K], v[K:2 * K]
        move = v[2 * K:2 * K + K * K].reshape(K, K)
        emit = v[2 * K + K * K:].reshape(n, K)
        top, road = best_road(emit, move, start, end)
        print("%.6f" % top)
        print(*road)


main()
