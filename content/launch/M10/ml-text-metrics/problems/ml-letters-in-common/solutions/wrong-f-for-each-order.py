import sys
from collections import Counter

import numpy as np


def pieces(text, n):
    return Counter(text[i:i + n] for i in range(len(text) - n + 1))


def spelling_scores(truth, tries, top, beta):
    truth = truth.replace(" ", "")
    size = len(truth)
    known = {n: pieces(truth, n) for n in range(1, min(top, size) + 1)}
    out = np.zeros(len(tries))
    for i, attempt in enumerate(tries):
        attempt = attempt.replace(" ", "")
        m = len(attempt)
        kept = np.arange(1, min(top, size, m) + 1)
        if len(kept) == 0:
            continue
        common = np.zeros(len(kept))
        for n in kept:
            have = known[n]
            common[n - 1] = sum(min(x, have[g]) for g, x in pieces(attempt, n).items() if g in have)
        ps = common / (m - kept + 1)
        rs = common / (size - kept + 1)
        p, r = ps.mean(), rs.mean()
        if p > 0:
            low = beta ** 2 * ps + rs
            out[i] = np.mean((1 + beta ** 2) * ps * rs / np.where(low > 0, low, 1))
    return out


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        k, top, beta = rows[at].split()
        k, top, beta = int(k), int(top), float(beta)
        truth = rows[at + 1]
        tries = ["" if r == "-" else r for r in rows[at + 2:at + 2 + k]]
        at += 2 + k
        print(" ".join("%.6f" % x for x in spelling_scores(truth, tries, top, beta)))


main()
