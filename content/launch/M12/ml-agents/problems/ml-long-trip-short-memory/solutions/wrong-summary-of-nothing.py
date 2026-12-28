import sys
import numpy as np


def remember(tokens, link, moments, budget, head, shrink):
    n = len(tokens)
    upto = np.concatenate(([0], np.cumsum(tokens)))
    results = np.flatnonzero(link >= 0)
    change = np.bincount(link[results] + 1, minlength=n + 2) - np.bincount(results + 1, minlength=n + 2)
    allowed = np.cumsum(change) == 0
    cuts = np.arange(2, n)
    cuts = cuts[allowed[2:n]]
    folded = upto[cuts] - upto[1]
    note = head + (folded + shrink - 1) // shrink
    part = note - upto[cuts]
    room = budget - upto[1] - upto[moments]
    at = np.searchsorted(-part, -room, side="left")
    cuts = np.append(cuts, n + 1)
    note = np.append(note, 0)
    p, s = cuts[at], note[at]
    whole = upto[moments] + head <= budget
    p = np.where(whole, 1, p)
    s = np.where(whole, 0, s)
    fits = p < moments
    size = upto[1] + s + upto[moments] - upto[np.minimum(p, n)]
    return np.stack((np.where(fits, p, -1), np.where(fits, s, 0), np.where(fits, size, 0)), axis=1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, q, budget, head, shrink = [int(x) for x in data[at:at + 5]]
        at += 5
        tokens = data[at:at + n]
        link = data[at + n:at + 2 * n]
        moments = data[at + 2 * n:at + 2 * n + q]
        at += 2 * n + q
        for row in remember(tokens, link, moments, budget, head, shrink):
            print("%d %d %d" % tuple(row))


main()
