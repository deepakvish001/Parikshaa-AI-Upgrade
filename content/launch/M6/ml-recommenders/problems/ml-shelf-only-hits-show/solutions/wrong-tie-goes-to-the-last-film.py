import sys
import numpy as np


def audit_shelves(views, shelves, watched):
    n = len(views)
    k = shelves.shape[1]
    hit = (shelves == watched[:, None]).any(axis=1)
    weight = 1.0 / (1.0 + views[watched])
    fair = weight[hit].sum() / weight.sum()
    shown = np.zeros(n, dtype=bool)
    shown[shelves.ravel()] = True
    order = np.argsort(views, kind="stable")[::-1]
    total = views.sum()
    size = int(np.argmax(2 * np.cumsum(views[order]) >= total)) + 1
    head = np.zeros(n, dtype=bool)
    head[order[:size]] = True
    lazy = np.zeros(n, dtype=bool)
    lazy[order[:k]] = True
    return hit.mean(), fair, shown.mean(), head[shelves].mean(), lazy[watched].mean()


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, k = (int(x) for x in data[at:at + 3])
        at += 3
        views = data[at:at + n].copy()
        at += n
        shelves = data[at:at + m * k].reshape(m, k).copy()
        at += m * k
        watched = data[at:at + m].copy()
        at += m
        print(" ".join("%.6f" % x for x in audit_shelves(views, shelves, watched)))


main()
