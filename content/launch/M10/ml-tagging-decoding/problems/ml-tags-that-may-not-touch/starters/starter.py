import sys
import numpy as np


def best_allowed(emit, move, locked):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, K = int(data[at]), 2 * int(data[at + 1]) + 1
        at += 2
        locked = np.array(data[at:at + n], dtype=np.int64)
        at += n
        v = np.array(data[at:at + K * K + n * K], dtype=np.float64)
        at += K * K + n * K
        move, emit = v[:K * K].reshape(K, K), v[K * K:].reshape(n, K)
        top, road = best_allowed(emit, move, locked)
        if top is None:
            print("impossible", road)
        else:
            print("%.6f" % top)
            print(*road)


main()
