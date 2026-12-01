# Args: seed q mode. Prints one test: q lines "add x" or "count l r", 1 <= x, l <= r <= 10^6,
# at most 1000 different weights over the whole test, at least 1 count.
# Modes:
#   random - up to 1000 weights anywhere; ranges often start or end exactly on a weight
#   small  - weights 1..12, so ends meet weights all the time (the brute checks these)
#   few    - only 3 weights with many boxes each
#   exact  - many counts with l = r, or l and r both on weights
#   big    - weights near 10^6, ranges up to 10^6
#   wide   - 1000 weights; first half adds, then counts over wide ranges
#            (counting box by box, e.g. distance on a multiset, is slow)
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**6
if mode == "small":
    pool = list(range(1, 13))
elif mode == "few":
    pool = rng.sample(range(1, M + 1), 3)
elif mode == "big":
    pool = rng.sample(range(M - 3000, M + 1), min(1000, max(1, q // 3)))
else:
    pool = rng.sample(range(1, M + 1), min(1000, max(1, q // 3)))
used = []
ops = []
counts = 0


def end_point(lo_side):
    # a weight that was added, a neighbour of it, or anything
    t = rng.random()
    if used and t < 0.6:
        w = rng.choice(used)
        if t < 0.15:
            w += -1 if lo_side else 1
        return min(M, max(1, w))
    if mode == "small":
        return rng.randint(1, 13 if lo_side else 12)
    return rng.randint(1, M)


if mode == "wide":
    pool = rng.sample(range(1, M + 1), 1000)
    for _ in range(q // 2):
        ops.append(f"add {rng.choice(pool)}")
    for k in range(q - q // 2):
        ops.append(f"count {rng.randint(1, 30)} {M - rng.randint(0, 30)}")
        counts += 1
else:
    add_share = {"few": 0.6, "small": 0.55}.get(mode, 0.5)
    for k in range(q):
        if (k < q - 1 or counts > 0) and rng.random() < add_share:
            x = rng.choice(pool)
            used.append(x)
            ops.append(f"add {x}")
        else:
            if mode == "exact" and used and rng.random() < 0.5:
                l = r = rng.choice(used)
            else:
                l, r = end_point(True), end_point(False)
                if l > r:
                    l, r = r, l
            ops.append(f"count {l} {r}")
            counts += 1
print(q)
print("\n".join(ops))
