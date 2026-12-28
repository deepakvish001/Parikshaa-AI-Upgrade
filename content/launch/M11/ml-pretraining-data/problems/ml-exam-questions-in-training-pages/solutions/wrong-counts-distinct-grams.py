import sys
import numpy as np


def contamination(pages, items, right, m, tau):
    def codes(seqs):
        lens = np.array([len(s) for s in seqs])
        flat = np.concatenate(seqs).astype(np.int64)
        owner = np.repeat(np.arange(len(seqs)), lens)
        n = len(flat) - m + 1
        if n <= 0:
            return np.zeros(0, np.int64), np.zeros(0, np.int64)
        c = np.zeros(n, np.int64)
        for j in range(m):
            c = c * 1000 + flat[j:j + n]
        inside = owner[:n] == owner[m - 1:m - 1 + n]
        return c[inside], owner[:n][inside]

    seen = np.unique(codes(pages)[0])
    c, owner = codes(items)
    hit = np.isin(c, seen)
    pairs = np.unique(np.stack([owner, c, hit.astype(np.int64)]), axis=1)
    h = np.bincount(pairs[0], weights=pairs[2], minlength=len(items)).astype(np.int64)
    total = np.bincount(pairs[0], minlength=len(items))
    scores = h / total
    flag = 100 * h >= tau * total
    right = np.asarray(right, dtype=np.float64)
    acc_clean = float(right[~flag].mean()) if (~flag).any() else -1.0
    return scores, int(flag.sum()), float(right.mean()), acc_clean


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, q, m, tau = (int(x) for x in data[at:at + 4])
        at += 4
        pages = []
        for _ in range(p):
            n = int(data[at])
            pages.append(np.array(data[at + 1:at + 1 + n], dtype=np.int64))
            at += 1 + n
        items, right = [], []
        for _ in range(q):
            right.append(int(data[at]))
            n = int(data[at + 1])
            items.append(np.array(data[at + 2:at + 2 + n], dtype=np.int64))
            at += 2 + n
        scores, flagged, acc_all, acc_clean = contamination(pages, items, np.array(right), m, tau)
        print("%d %.6f %.6f" % (flagged, acc_all, acc_clean))
        print(" ".join("%.6f" % s for s in scores))


main()
