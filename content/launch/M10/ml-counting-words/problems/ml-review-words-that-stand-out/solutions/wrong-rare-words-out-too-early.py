import sys
import numpy as np


def stand_out(counts, shop, s, least, k):
    V = counts.shape[1]
    here = counts[shop]
    there = counts.sum(axis=0) - here
    share_here = (here + s) / (here.sum() + s * V)
    share_there = (there + s) / (there.sum() + s * V)
    ids = np.flatnonzero(here >= least)
    total_here = here[ids].sum() + s * len(ids)
    total_there = there[ids].sum() + s * len(ids)
    score = np.log((here + s) / max(total_here, s) / ((there + s) / max(total_there, s)))
    order = np.lexsort((ids, -np.round(score[ids], 9)))
    ids = ids[order[:k]]
    return ids, score[ids]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, V, shop, least, k = (int(x) for x in data[at:at + 5])
        s = float(data[at + 5])
        at += 6
        counts = np.array(data[at:at + n * V], dtype=np.int64).reshape(n, V)
        at += n * V
        ids, scores = stand_out(counts, shop, s, least, k)
        out = [str(len(ids))]
        for w, x in zip(ids, scores):
            out.append("%d %.6f" % (w, x))
        print(" ".join(out))


main()
