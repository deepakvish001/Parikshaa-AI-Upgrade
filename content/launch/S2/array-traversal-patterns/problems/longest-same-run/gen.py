# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default: values from a pool of 3, so short blocks appear by chance),
#        runs (blocks of random length 1..20, neighbouring blocks differ),
#        tie (several blocks share the longest length; the first of them is not at the end),
#        lastlong (the last block is strictly the longest), same (every value equal),
#        distinct (no two neighbours are equal), wide (values from the whole range lo..hi).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def new_value(prev):
    while True:
        v = rng.randint(lo, hi)
        if v != prev:
            return v


def blocks(lengths):
    out, prev = [], None
    for length in lengths:
        v = new_value(prev)
        out.extend([v] * length)
        prev = v
    return out


if mode == "same":
    a = [rng.randint(lo, hi)] * n
elif mode == "distinct":
    a, prev = [], None
    for _ in range(n):
        prev = new_value(prev)
        a.append(prev)
elif mode in ("runs", "tie", "lastlong"):
    top = max(2, min(20, n // 4))
    lengths, left = [], n
    while left > 0:
        k = min(left, rng.randint(1, top - 1))
        lengths.append(k)
        left -= k
    if mode == "tie" and n >= 2 * top + 1:
        lengths = [k for k in lengths]
        total = sum(lengths)
        # make two or three blocks of length top, the first early, by trimming others
        picks = sorted(rng.sample(range(len(lengths) - 1), min(3, len(lengths) - 1)))
        for p in picks:
            lengths[p] = top
        # rebalance to exactly n
        while sum(lengths) > n:
            j = max(range(len(lengths)), key=lambda q: (lengths[q] if lengths[q] < top else -1))
            if lengths[j] >= top or lengths[j] <= 1:
                lengths.pop()
            else:
                lengths[j] -= 1
        while sum(lengths) < n:
            lengths.append(1)
    if mode == "lastlong":
        lengths = [min(k, top - 1) for k in lengths]
        lengths[-1] = top
        while sum(lengths) > n:
            if len(lengths) == 1:
                lengths[0] = n
                break
            lengths.pop(0)
        while sum(lengths) < n:
            lengths.insert(0, 1)
    a = blocks(lengths)
elif mode == "wide":
    a = [rng.randint(lo, hi) for _ in range(n)]
    for i in range(1, n):
        if rng.random() < 0.4:
            a[i] = a[i - 1]
else:
    pool = [rng.randint(lo, hi) for _ in range(3)]
    a = [rng.choice(pool) for _ in range(n)]
print(n)
print(" ".join(map(str, a[:n])))
