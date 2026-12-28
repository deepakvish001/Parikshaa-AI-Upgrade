import sys
import numpy as np


def draw_from_shortlist(scores, k, p, u):
    order = np.argsort(-scores, kind="stable")[:k]
    s = scores[order]
    weight = np.exp(s - s[0])
    chance = weight / weight.sum()
    run = np.cumsum(chance)
    whole = np.exp(scores - s[0]).sum()
    kept = k if p >= 1 else min(k, int(np.searchsorted(np.cumsum(weight / whole), p, side="left")) + 1)
    run = run[:kept]
    at = np.searchsorted(run, u * run[-1], side="right")
    at = np.minimum(at, kept - 1)
    return kept, order[at], chance[at] / run[-1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, p, d = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        u = np.array(data[at:at + d], dtype=np.float64)
        at += d
        kept, picks, chances = draw_from_shortlist(scores, k, p, u)
        print(int(kept))
        print(" ".join(str(int(x)) for x in picks))
        print(" ".join("%.6f" % x for x in chances))


main()
