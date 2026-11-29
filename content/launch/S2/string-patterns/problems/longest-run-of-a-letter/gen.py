# Args: seed t lo hi [mode]. Prints one test: t words, each of length lo..hi (all lengths together <= 200000).
# Modes: random (default: letters from a pool of 3, so short runs appear by chance),
#        runs (runs of random length 1..12, neighbouring runs differ),
#        tie (two or more runs share the longest length; the first of them is not the last run),
#        lastlong (the last run is strictly the longest), distinct (no two neighbours are equal),
#        same (the whole word is one letter).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LETTERS = "abcdefghijklmnopqrstuvwxyz"


def other(prev):
    while True:
        c = rng.choice(LETTERS)
        if c != prev:
            return c


def from_lengths(lengths):
    out, prev = [], None
    for k in lengths:
        c = other(prev)
        out.append(c * k)
        prev = c
    return "".join(out)


def word(n):
    if mode == "same":
        return rng.choice(LETTERS) * n
    if mode == "distinct":
        out, prev = [], None
        for _ in range(n):
            prev = other(prev)
            out.append(prev)
        return "".join(out)
    if mode in ("runs", "tie", "lastlong"):
        top = max(1, min(12, n // 3))
        lengths, left = [], n
        while left > 0:
            k = min(left, rng.randint(1, top))
            lengths.append(k)
            left -= k
        if mode == "tie" and n >= 3:
            big = top + 1
            m = len(lengths)
            lengths = [min(k, top) for k in lengths]
            # put two runs of length big: one early, one later; then cut the rest to fit n
            first, second = 0, max(1, m // 2)
            lengths[first] = big
            if second < m:
                lengths[second] = big
            while sum(lengths) > n and len(lengths) > 2:
                lengths.pop()
            if sum(lengths) > n:
                lengths = [1] * n
            while sum(lengths) < n:
                lengths.append(1)
        if mode == "lastlong" and n >= 2:
            lengths = [min(k, top) for k in lengths]
            lengths[-1] = top + 1
            while sum(lengths) > n:
                if len(lengths) == 1:
                    lengths[0] = n
                    break
                lengths.pop(0)
            while sum(lengths) < n:
                lengths.insert(0, 1)
        return from_lengths(lengths)
    pool = rng.sample(LETTERS, 3)
    return "".join(rng.choice(pool) for _ in range(n))


print(t)
for _ in range(t):
    print(word(rng.randint(lo, hi)))
