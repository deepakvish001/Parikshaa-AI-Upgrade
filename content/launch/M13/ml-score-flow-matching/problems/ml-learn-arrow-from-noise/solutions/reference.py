import sys
import numpy as np


def arrow_lesson(photos, sigmas, pick, level, E, S):
    sg = sigmas[level][:, None]
    y = photos[pick] + sg * E
    lesson = -E / sg

    dist = ((y[:, None] - photos[None]) ** 2).sum(axis=2)
    logs = -dist / (2 * sg ** 2)
    chance = np.exp(logs - logs.max(axis=1, keepdims=True))
    chance /= chance.sum(axis=1, keepdims=True)
    best = (chance @ photos - y) / sg ** 2

    table = np.zeros((len(sigmas), 2))
    count = np.maximum(np.bincount(level, minlength=len(sigmas)), 1)
    for k, arrow in enumerate((S, best)):
        loss = (sg ** 2 * (arrow - lesson) ** 2).sum(axis=1)
        table[:, k] = np.bincount(level, weights=loss, minlength=len(sigmas)) / count
    return table, y + sg ** 2 * S


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(kind, *shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=kind).reshape(shape)

    for _ in range(int(data[0])):
        m, d, L, b = [int(v) for v in data[at:at + 4]]
        at += 4
        sigmas, photos = take(np.float64, L), take(np.float64, m, d)
        pick, level = take(np.int64, b), take(np.int64, b)
        E, S = take(np.float64, b, d), take(np.float64, b, d)
        table, clean = arrow_lesson(photos, sigmas, pick, level, E, S)
        for row in table:
            print("%.6f %.6f" % (row[0], row[1]))
        for row in clean:
            print(" ".join("%.6f" % v for v in row))


main()
