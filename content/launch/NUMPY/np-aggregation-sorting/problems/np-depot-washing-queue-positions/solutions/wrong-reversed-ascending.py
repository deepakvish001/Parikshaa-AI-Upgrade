import sys
import numpy as np


def queue_places(km, back):
    order = np.lexsort((-back, km))[::-1]
    places = np.empty(len(km), dtype=np.int64)
    places[order] = np.arange(1, len(km) + 1)
    return places


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        n = data[at]
        km = data[at + 1:at + 1 + n]
        back = data[at + 1 + n:at + 1 + 2 * n]
        at += 1 + 2 * n
        print(*queue_places(km, back).tolist())


main()
