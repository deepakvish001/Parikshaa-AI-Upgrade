import sys
import numpy as np


def photos_to_ask(chances, places, b, d):
    waiting = []
    for i, row in enumerate(chances.tolist()):
        best, second = sorted(row, reverse=True)[:2]
        waiting.append((best - second, i))
    waiting.sort()
    spots = places.tolist()
    taken, passed = [], []
    for _, i in waiting:
        if len(taken) == b:
            break
        if all(sum((u - v) ** 2 for u, v in zip(spots[i], spots[j])) >= d * d for j in taken):
            taken.append(i)
        else:
            passed.append(i)
    first_walk = len(taken)
    return taken + passed[:b - first_walk], first_walk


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
