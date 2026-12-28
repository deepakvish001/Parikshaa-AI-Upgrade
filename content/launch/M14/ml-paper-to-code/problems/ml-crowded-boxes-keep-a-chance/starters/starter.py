import sys
import numpy as np


def overlaps(A, B):
    return np.zeros((len(A), len(B)))


def soft_nms(boxes, scores, method, value, floor):
    return np.zeros(0, dtype=np.int64), np.zeros(0)


def average_precision(found, truths, tau):
    return 0.0


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=np.float64).reshape(rows, cols)

    for _ in range(int(data[0])):
        images, C, method = int(data[at]), int(data[at + 1]), data[at + 2]
        value, floor, q = float(data[at + 3]), float(data[at + 4]), int(data[at + 5])
        at += 6
        taus = take(1, q)[0]
        found, truths = [[] for _ in range(C)], [[] for _ in range(C)]
        for _ in range(images):
            n, g = int(data[at]), int(data[at + 1])
            at += 2
            rows, marks = take(n, 4 + C), take(g, 5).astype(np.int64)
            boxes = rows[:, :4].astype(np.int64)
            for c in range(C):
                picked, noted = soft_nms(boxes, rows[:, 4 + c].copy(), method, value, floor)
                found[c].append((boxes[picked], noted))
                truths[c].append(marks[marks[:, 0] == c, 1:])
        for c in range(C):
            print(sum(len(s) for _, s in found[c]), "%.8f" % sum(float(s.sum()) for _, s in found[c]))
        used = [c for c in range(C) if sum(map(len, truths[c]))]
        print(" ".join("%.8f" % np.mean([average_precision(found[c], truths[c], tau) for c in used]) for tau in taus))


main()
