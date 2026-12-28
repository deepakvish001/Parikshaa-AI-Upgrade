import sys
import numpy as np


def finder_score(real, guess, line):
    best = np.zeros(len(guess))
    who = np.zeros(len(guess), dtype=np.int64)
    for photo in np.intersect1d(real[:, 0], guess[:, 0]):
        rows = np.flatnonzero(guess[:, 0] == photo)
        cols = np.flatnonzero(real[:, 0] == photo)
        a = guess[rows][:, None, 2:6]
        b = real[cols][None, :, 1:5]
        sides = np.minimum(a[..., 2:], b[..., 2:]) - np.maximum(a[..., :2], b[..., :2])
        both = np.clip(sides, 0, None).prod(axis=2)
        area_a = (a[..., 2:] - a[..., :2]).prod(axis=2)
        area_b = (b[..., 2:] - b[..., :2]).prod(axis=2)
        table = both / (area_a + area_b - both)
        first = table.argmax(axis=1)
        best[rows] = table[np.arange(len(rows)), first]
        who[rows] = cols[first]
    found = np.zeros(len(real), dtype=bool)
    marks = []
    skipped = 0
    for i in np.argsort(-guess[:, 1], kind="stable"):
        if best[i] < line:
            marks.append(0)
        elif real[who[i], 5] == 1:
            marks.append(0)
        else:
            marks.append(0 if found[who[i]] else 1)
            found[who[i]] = True
    marks = np.array(marks, dtype=np.float64)
    right = int(marks.sum())
    count = int((real[:, 5] == 0).sum())
    if count == 0:
        return -1.0, right, len(marks) - right, skipped
    precision = np.cumsum(marks) / np.arange(1, len(marks) + 1)
    later = np.maximum.accumulate(precision[::-1])[::-1]
    return (later * marks).sum() / count, right, len(marks) - right, skipped


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, g, line = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        real = np.array(data[at:at + 6 * m], dtype=np.float64).reshape(m, 6)
        at += 6 * m
        guess = np.array(data[at:at + 6 * g], dtype=np.float64).reshape(g, 6)
        at += 6 * g
        score, right, wrong, skipped = finder_score(real, guess, line)
        print("%.6f %d %d %d" % (score, right, wrong, skipped))


main()
