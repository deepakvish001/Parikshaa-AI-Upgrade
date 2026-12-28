import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

import numpy as np


def clear(rows):
    cell = np.array([[int(ch) for ch in r] for r in rows])
    clean = (cell < 2).astype(float)
    good = (cell == 1).astype(float)
    size = clean @ clean.T + 2
    b = good @ (clean - good).T
    d, half = (b - b.T) / size, 1.96 * np.sqrt(b + b.T + 1 - (b - b.T) ** 2 / size) / size
    return min(np.abs(d - half).min(), np.abs(d + half).min()) > 0.0000011


kind, t, mtop, ntop = A[1], A[2], A[3], A[4]
out = []
while len(out) < t:
    exact = kind in ("full", "close")
    m = mtop if exact else rng.randint(1, mtop)
    n = ntop if exact else rng.randint(1, ntop)
    hard = [rng.gauss(0, 1.5) for _ in range(n)]
    rows = []
    for j in range(m):
        skill = rng.uniform(0.3, 0.9) if kind == "close" else rng.uniform(-1.5, 2)
        share = {"none": 0, "most": 0.8}.get(kind, rng.choice([0, 0.1, 0.4, 0.7]))
        if kind == "swap":
            share = 0.7 if skill < 0 else 0.05
        word = []
        for h in hard:
            leak = rng.random() < (min(1, share * 2) if kind == "hardleak" and h > 0 else share)
            chance = 0.97 if leak else 1 / (1 + math.exp(h - skill))
            word.append("%d" % (2 * leak + (rng.random() < chance)))
        if not any(ch < "2" for ch in word):
            word[rng.randrange(n)] = rng.choice("01")
        rows.append("".join(word))
        if kind == "tie" and j and rng.random() < 0.5:
            old = list(rows[rng.randrange(j)])
            rng.shuffle(old)
            rows[-1] = "".join(old)
    if clear(rows):
        out.append(["%d %d" % (m, n)] + rows)
print("\n".join([str(t)] + [r for c in out for r in c]))
