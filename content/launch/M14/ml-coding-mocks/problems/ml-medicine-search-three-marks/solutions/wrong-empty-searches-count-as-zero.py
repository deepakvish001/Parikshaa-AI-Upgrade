import sys
import numpy as np


def search_marks(grades, shown, k):
    useful = (grades > 0).sum(axis=1)
    use = useful > 0
    counted = int(use.sum())
    if counted == 0:
        return -1.0, -1.0, -1.0, 0
    grades, shown, useful = grades[use], shown[use], useful[use]
    seen = np.take_along_axis(grades, shown, axis=1)
    hit = seen > 0
    recall = hit[:, :k].sum(axis=1) / useful
    first = np.where(hit.any(axis=1), 1.0 / (hit.argmax(axis=1) + 1), 0.0)
    weight = 1.0 / np.log2(np.arange(2, grades.shape[1] + 2))
    got = 2.0 ** seen[:, :k] - 1
    best = 2.0 ** (-np.sort(-grades, axis=1))[:, :k] - 1
    order = (got @ weight[:got.shape[1]]) / (best @ weight[:best.shape[1]])
    return recall.sum() / len(use), first.sum() / len(use), order.sum() / len(use), counted


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        q, m, s, k = (int(z) for z in data[at:at + 4])
        at += 4
        grades = data[at:at + q * m].reshape(q, m)
        at += q * m
        shown = data[at:at + q * s].reshape(q, s)
        at += q * s
        print("%.6f %.6f %.6f %d" % search_marks(grades, shown, k))


main()
