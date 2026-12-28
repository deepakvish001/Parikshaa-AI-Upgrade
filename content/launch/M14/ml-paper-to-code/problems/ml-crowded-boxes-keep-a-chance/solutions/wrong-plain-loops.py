import sys
import numpy as np


def mask_scores(digits, p, cut):
    masks = digits >= cut
    size = masks.sum(axis=1)
    total = (digits * masks).sum(axis=1)
    return masks, p * total / (9 * np.maximum(size, 1))


def overlap_table(masks):
    rows = masks.tolist()
    o = np.eye(len(rows))
    for i, a in enumerate(rows):
        for j in range(i + 1, len(rows)):
            both = either = 0
            for x, y in zip(a, rows[j]):
                if x and y:
                    both += 1
                if x or y:
                    either += 1
            o[i, j] = o[j, i] = both / either
    return o


def decay(o, classes, kernel, sigma):
    if len(o) == 0:
        return np.zeros(0), np.zeros(0)
    before = np.triu(classes[:, None] == classes, 1)
    c = np.where(before, o, 0.0).max(axis=0)

    def f(x):
        return 1 - x if kernel == "linear" else np.exp(-x * x / sigma)

    voters = c < 1
    weight = f(np.where(voters, c, 0.0))
    votes = np.where(before & voters[:, None], f(o) / weight[:, None], np.inf)
    return c, np.minimum(votes.min(axis=0), 1.0)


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
