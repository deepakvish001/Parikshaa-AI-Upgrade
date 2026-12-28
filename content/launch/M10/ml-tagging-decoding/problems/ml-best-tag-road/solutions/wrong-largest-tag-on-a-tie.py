import sys
import numpy as np


def best_road(emit, move, start, end):
    n, K = emit.shape
    came = np.zeros((n, K), dtype=np.int64)
    best = start + emit[0]
    for i in range(1, n):
        total = best[:, None] + move
        came[i] = K - 1 - total[::-1].argmax(axis=0)
        best = total.max(axis=0) + emit[i]
    best = best + end
    road = np.zeros(n, dtype=np.int64)
    road[-1] = best.argmax()
    for i in range(n - 1, 0, -1):
        road[i - 1] = came[i, road[i]]
    return best.max(), road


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
