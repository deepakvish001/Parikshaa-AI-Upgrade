import sys
import numpy as np


def hold_back(logp, entail, line, right, goal):
    q, r = logp.shape
    yes = entail >= line
    same = yes & yes.transpose(0, 2, 1)
    weight = np.exp(logp - logp.max(axis=1, keepdims=True))
    weight /= weight.sum(axis=1, keepdims=True)
    first = np.zeros((q, r), dtype=bool)
    seat = np.zeros((q, r), dtype=np.int64)
    mass = np.zeros((q, r))
    rows = np.arange(q)
    for a in range(r):
        fits = np.zeros((q, r), dtype=bool)
        for b in range(a):
            hit = np.flatnonzero(same[:, b, a])
            fits[hit, seat[hit, b]] = True
        joins = fits.any(axis=1)
        group = np.where(joins, fits.argmax(axis=1), a)
        seat[:, a] = group
        mass[rows, group] += weight[:, a]
    logs = np.log(np.where(mass > 0, mass, 1.0))
    doubt = np.abs((mass * logs).sum(axis=1))
    near = np.round(doubt, 8)
    good, bad = np.sort(near[right == 1]), near[right == 0]
    find = -1.0
    if len(good) and len(bad):
        below = np.searchsorted(good, bad, side="left")
        upto = np.searchsorted(good, bad, side="right")
        find = (below + upto).mean() / 2 / len(good)
    order = np.argsort(near, kind="stable")
    ranked = near[order]
    count = np.arange(1, q + 1)
    ok = 100 * np.cumsum(right[order]) >= goal * count
    ok &= np.append(ranked[1:] != ranked[:-1], True)
    shown = int(count[ok].max()) if ok.any() else 0
    return doubt, find, shown


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        q, r, line, goal = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        block = data[at:at + q * (1 + r + r * r)].reshape(q, 1 + r + r * r)
        at += block.size
        right = block[:, 0].astype(np.int64)
        logp = block[:, 1:1 + r].copy()
        entail = block[:, 1 + r:].reshape(q, r, r).copy()
        doubt, find, shown = hold_back(logp, entail, line, right, goal)
        print(" ".join("%.9f" % d for d in doubt))
        print("%.9f %d" % (find, shown))


main()
