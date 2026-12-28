import sys
import numpy as np


def sort_crates(train, label, fresh):
    n, d = train.shape
    i, j = np.triu_indices(d, 1)
    old, new = np.log(train), np.log(fresh)
    made = np.hstack([old[:, i] - old[:, j], old[:, i] + old[:, j]])
    made_new = np.hstack([new[:, i] - new[:, j], new[:, i] + new[:, j]])
    order = np.argsort(made, axis=0, kind="stable")
    ranked = np.take_along_axis(made, order, axis=0)
    columns = np.arange(made.shape[1])
    best = None
    for word in (1, 0):
        gain = np.where(label[order] == word, 1, -1)
        total = np.vstack([np.zeros((1, len(columns)), dtype=int), np.cumsum(gain, axis=0)])
        rise = total - np.minimum.accumulate(total, axis=0)
        end = np.argmax(rise, axis=0)
        right = rise[end, columns] + np.sum(label != word)
        c = int(np.argmax(right))
        if best is None or right[c] > best[0]:
            hi = int(end[c])
            lo = int(np.argmin(total[:hi + 1, c]))
            best = (right[c], word, c, lo, hi)
    _, word, c, lo, hi = best
    v = ranked[:, c]
    low = -np.inf if lo == 0 else (v[lo - 1] + v[lo]) / 2
    high = np.inf if hi == n else (v[hi - 1] + v[hi]) / 2
    inside = (made_new[:, c] > low) & (made_new[:, c] < high)
    return np.where(inside, word, 1 - word)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at + 2:at + 5])
        at += 5
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        fresh = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        words = sort_crates(table[:, :d].copy(), table[:, d].astype(np.int64), fresh)
        print(" ".join(str(int(v)) for v in words))


main()
