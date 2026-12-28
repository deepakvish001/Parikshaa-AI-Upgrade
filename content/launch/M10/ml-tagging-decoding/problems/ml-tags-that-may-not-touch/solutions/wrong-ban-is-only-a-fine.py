import sys
import numpy as np


def best_allowed(emit, move, locked):
    n, K = emit.shape
    inside = np.arange(2, K, 2)
    legal = np.ones((K, K), dtype=bool)
    legal[:, inside] = False
    legal[inside - 1, inside] = True
    legal[inside, inside] = True
    step = np.where(legal, move, move - 100.0)
    for i in range(1, n):
        if locked[i] in inside and locked[i - 1] not in (-1, locked[i], locked[i] - 1):
            return (None, i) if locked[0] not in inside else (None, 0)
    fits = (locked[:, None] == -1) | (locked[:, None] == np.arange(K))
    word = np.where(fits, emit, -np.inf)
    word[0, inside] = -np.inf
    came = np.zeros((n, K), dtype=np.int64)
    best = word[0]
    if best.max() == -np.inf:
        return None, 0
    for i in range(1, n):
        total = best[:, None] + step
        came[i] = total.argmax(axis=0)
        best = total.max(axis=0) + word[i]
        if best.max() == -np.inf:
            return None, i
    road = np.zeros(n, dtype=np.int64)
    road[-1] = best.argmax()
    for i in range(n - 1, 0, -1):
        road[i - 1] = came[i, road[i]]
    return best.max(), road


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
