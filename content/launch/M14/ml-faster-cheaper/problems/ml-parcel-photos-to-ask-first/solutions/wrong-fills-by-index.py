import sys
import numpy as np


def photos_to_ask(chances, places, b, d):
    ranked = np.sort(chances, axis=1)
    margin = ranked[:, -1] - ranked[:, -2]
    order = np.argsort(margin, kind="stable")
    spots = places[order]
    allowed = np.ones(len(order), dtype=bool)
    left = np.ones(len(order), dtype=bool)
    taken = []
    while len(taken) < b:
        at = int(np.argmax(allowed))
        if not allowed[at]:
            break
        taken.append(at)
        gap = ((spots - spots[at]) ** 2).sum(axis=1)
        allowed &= gap >= d * d
        allowed[at] = False
        left[at] = False
    first_walk = len(taken)
    fill = np.flatnonzero(left)
    fill = fill[np.argsort(order[fill])][:b - first_walk]
    return order[np.concatenate((np.array(taken, dtype=np.int64), fill))], first_walk


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, c, k, b, d = (int(v) for v in data[at:at + 5])
        at += 5
        table = data[at:at + n * (c + k)].reshape(n, c + k)
        at += n * (c + k)
        taken, first_walk = photos_to_ask(table[:, :c], table[:, c:], b, d)
        print(int(first_walk), *[int(i) for i in taken])


main()
