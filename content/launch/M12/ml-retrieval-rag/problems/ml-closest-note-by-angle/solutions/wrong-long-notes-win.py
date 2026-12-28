import sys
import numpy as np


def notes_same_way(notes, asks, k):
    a = asks.astype(np.float64)
    b = notes.astype(np.float64)
    la = np.sqrt((a * a).sum(axis=1))
    lb = np.sqrt((b * b).sum(axis=1))
    bottom = np.repeat(la[:, None], len(lb), axis=1)
    bottom[bottom == 0] = 1.0
    close = np.round((a @ b.T) / bottom, 9)
    ids = np.argsort(-close, axis=1, kind="stable")[:, :k]
    return ids, np.take_along_axis(close, ids, axis=1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, q, k = (int(x) for x in data[at:at + 4])
        at += 4
        notes = data[at:at + n * d].reshape(n, d).copy()
        at += n * d
        asks = data[at:at + q * d].reshape(q, d).copy()
        at += q * d
        ids, close = notes_same_way(notes, asks, k)
        for row, vals in zip(ids, close):
            out.append(" ".join("%d %.6f" % (i, c + 0.0) for i, c in zip(row, vals)))
    print("\n".join(out))


main()
