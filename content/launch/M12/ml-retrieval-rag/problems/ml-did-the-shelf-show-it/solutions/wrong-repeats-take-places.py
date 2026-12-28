import sys
import numpy as np


def shelf_marks(shown, right, k):
    q, m = shown.shape
    same = shown[:, :, None] == shown[:, None, :]
    earlier = np.tril(np.ones((m, m), dtype=bool), -1)
    new = (shown >= 0) & ~(same & earlier).any(axis=2)
    place = np.broadcast_to(np.arange(1, m + 1), (q, m))
    hit = new & right[np.arange(q)[:, None], shown]
    total = right.sum(axis=1)
    found = (hit & (place <= k)).sum(axis=1) / np.maximum(total, 1)
    early = np.where(hit, 1.0 / place, 0.0).max(axis=1)
    use = total > 0
    if not use.any():
        return 0.0, 0.0
    return found[use].mean(), early[use].mean()


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        q, m, b, k = (int(x) for x in data[at:at + 4])
        at += 4
        shown = data[at:at + q * m].reshape(q, m).copy()
        at += q * m
        right = np.zeros((q, b), dtype=bool)
        for i in range(q):
            c = int(data[at])
            right[i, data[at + 1:at + 1 + c]] = True
            at += 1 + c
        found, early = shelf_marks(shown, right, k)
        print("%.6f %.6f" % (found, early))


main()
