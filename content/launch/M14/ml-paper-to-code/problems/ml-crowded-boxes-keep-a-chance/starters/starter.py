import sys
import numpy as np


def mask_scores(digits, p, cut):
    return np.zeros(digits.shape, dtype=bool), np.zeros(len(p))


def overlap_table(masks):
    return np.zeros((len(masks), len(masks)))


def decay(o, classes, kernel, sigma):
    return np.zeros(len(o)), np.ones(len(o))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, P, cut, kernel = int(data[at]), int(data[at + 1]), int(data[at + 2]), data[at + 3]
        sigma, floor, keep = float(data[at + 4]), float(data[at + 5]), int(data[at + 6])
        rows = data[at + 7:at + 7 + 3 * n]
        at += 7 + 3 * n
        classes = np.array(rows[0::3], dtype=np.int64)
        p = np.array(rows[1::3], dtype=np.float64)
        digits = np.frombuffer("".join(rows[2::3]).encode(), dtype=np.uint8).reshape(n, P).astype(np.int64) - 48
        masks, scores = mask_scores(digits, p, cut)
        order = np.argsort(-scores, kind="stable")
        order = order[scores[order] > 0]
        c, d = decay(overlap_table(masks[order]), classes[order], kernel, sigma)
        new = scores[order] * d
        kept = [(-s, int(r)) for s, r in zip(new.tolist(), order) if s >= floor]
        kept = sorted(kept)[:keep]
        print(len(order), "%.8f %.8f %.8f" % (scores[order].sum(), c.sum(), d.sum()))
        print(len(kept))
        for s, r in kept:
            print(r, "%.8f" % -s)


main()
