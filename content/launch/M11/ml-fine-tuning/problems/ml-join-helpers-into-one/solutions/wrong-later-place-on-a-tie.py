import sys
import numpy as np


def join_helpers(base, helpers, tickets, keep, scale):
    change = helpers - base
    d = len(base)
    room = (d * keep + 99) // 100
    order = np.argsort(np.abs(change), axis=1, kind="stable")[:, ::-1]
    kept = np.zeros_like(change)
    first = order[:, :room]
    np.put_along_axis(kept, first, np.take_along_axis(change, first, axis=1), axis=1)
    heavy = kept * tickets[:, None]
    winner = np.sign(heavy.sum(axis=0))
    agree = (np.sign(kept) == winner) & (winner != 0)
    top = (heavy * agree).sum(axis=0)
    bottom = (tickets[:, None] * agree).sum(axis=0)
    joined = base + scale * top / np.maximum(bottom, 1)
    disputed = np.count_nonzero((kept > 0).any(axis=0) & (kept < 0).any(axis=0))
    return joined, disputed


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        count, d, keep, scale = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        tickets = np.array(data[at:at + count], dtype=np.int64)
        at += count
        base = np.array(data[at:at + d], dtype=np.int64)
        at += d
        helpers = np.array(data[at:at + count * d], dtype=np.int64).reshape(count, d)
        at += count * d
        joined, disputed = join_helpers(base, helpers, tickets, keep, scale)
        print(int(disputed))
        print(" ".join("%.9f" % x for x in joined))


main()
