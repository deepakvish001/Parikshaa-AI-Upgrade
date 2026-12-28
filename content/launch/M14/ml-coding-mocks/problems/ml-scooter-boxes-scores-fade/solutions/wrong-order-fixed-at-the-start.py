import sys
import numpy as np


def fade_and_pick(boxes, scores, mode, value, floor, keep):
    now = scores.astype(np.float64)
    x1, y1, x2, y2 = boxes.T
    area = (x2 - x1) * (y2 - y1)
    picked, noted = [], []
    while len(picked) < keep:
        i = next(int(j) for j in np.argsort(-scores, kind="stable") if now[j] >= 0 or now.max() < 0)
        if now[i] < floor - 1e-9:
            break
        picked.append(i)
        noted.append(float(now[i]))
        wide = np.maximum(np.minimum(x2, x2[i]) - np.maximum(x1, x1[i]), 0)
        high = np.maximum(np.minimum(y2, y2[i]) - np.maximum(y1, y1[i]), 0)
        both = wide * high
        o = both / (area + area[i] - both)
        if mode == "cut":
            factor = np.where(o > value, 1 - o, 1.0)
        else:
            factor = np.exp(-o * o / value)
        now = now * factor
        now[i] = -1.0
    return picked, noted


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, mode, value, floor, keep = int(data[at]), data[at + 1], float(data[at + 2]), float(data[at + 3]), int(data[at + 4])
        at += 5
        rows = np.array(data[at:at + 5 * n], dtype=np.float64).reshape(n, 5)
        at += 5 * n
        picked, noted = fade_and_pick(rows[:, :4].astype(np.int64), rows[:, 4].copy(), mode, value, floor, keep)
        print(len(picked))
        for i, s in zip(picked, noted):
            print("%d %.6f" % (i, s))


main()
