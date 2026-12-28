import sys
import numpy as np


def read_stalls(points, eps, need, start):
    x, y = points[:, 0], points[:, 1]
    near = (x[:, None] - x) ** 2 + (y[:, None] - y) ** 2 <= eps * eps
    crowded = near.sum(axis=1) - 1 >= need
    border = ~crowded & (near & crowded).any(axis=1)
    letters = "".join(np.where(crowded, "C", np.where(border, "B", "N")))
    if not crowded[start]:
        return letters, 0
    heard = np.zeros(len(points), dtype=bool)
    heard[start] = True
    ask = [start]
    while ask:
        new = near[ask.pop()] & ~heard
        heard |= new
        ask.extend(np.flatnonzero(new & crowded).tolist())
    return letters, int(heard.sum())


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, eps, need, start = (int(v) for v in data[at:at + 4])
        at += 4
        points = data[at:at + 2 * n].reshape(n, 2)
        at += 2 * n
        letters, count = read_stalls(points, eps, need, start)
        print(letters, count)


main()
