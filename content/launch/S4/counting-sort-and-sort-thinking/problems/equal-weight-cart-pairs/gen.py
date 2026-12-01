# Args: seed n maxv mode. Prints one test: n (the number of carts), then the 2n parcel weights.
# Size note: the statement allows n up to 10^5 (2 * 10^5 weights) and weights up to 2 * 10^9,
# but 2 * 10^5 weights of 11 bytes would pass the 900 KB test cap. So the tests with
# n = 10^5 use maxv = 999 (at most 4 bytes per weight), and the tests with weights near
# 2 * 10^9 use n up to 3 * 10^4.
# Modes:
#   yes      - pick a total T, make n pairs (x, T - x), shuffle: the answer is YES T
#   bigyes   - like yes, but T is above 2^31 - 1, so a 32-bit cart total wraps
#   swapno   - a yes test, then +1 on one parcel and -1 on a parcel of another cart: the
#              total weight still splits evenly, but the pairing breaks (answer NO)
#   random   - every weight uniform in 1..maxv (almost always NO)
#   same     - every weight is the same value: YES 2v
#   fewvals  - a yes test built from only 3 different pair kinds, with many repeats
#   sortedyes- a yes test printed in sorted order (light first)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "yes"
rng = random.Random(seed)


def pair_for(t):
    lo, hi = max(1, t - maxv), min(maxv, t - 1)
    x = rng.randint(lo, hi)
    return [x, t - x]


def yes_list(t, kinds=None):
    w = []
    if kinds:
        options = [pair_for(t) for _ in range(kinds)]
        for _ in range(n):
            w += list(rng.choice(options))
    else:
        for _ in range(n):
            w += pair_for(t)
    return w


if mode in ("yes", "swapno", "fewvals", "sortedyes"):
    if mode == "swapno":
        t = rng.randint(max(2, maxv // 2), maxv + 1)  # a middle total leaves room to move by 1
    else:
        t = rng.randint(max(2, maxv // 2), 2 * maxv) if maxv > 1 else 2
    w = yes_list(t, 3 if mode == "fewvals" else None)
    if mode == "swapno":
        # pairs are (w[2c], w[2c + 1]); raise the light one of cart 0, lower one of cart 1
        a, b = (0, 1) if w[0] <= w[1] else (1, 0)
        c = 2 if w[2] >= w[3] else 3
        if w[a] + 1 <= maxv and w[c] - 1 >= 1 and n >= 2:
            w[a] += 1
            w[c] -= 1
    rng.shuffle(w)
    if mode == "sortedyes":
        w.sort()
elif mode == "bigyes":
    t = rng.randint(2**31, 2 * maxv)
    w = yes_list(t)
    rng.shuffle(w)
elif mode == "same":
    v = rng.randint(1, maxv)
    w = [v] * (2 * n)
else:
    w = [rng.randint(1, maxv) for _ in range(2 * n)]
print(n)
print(" ".join(map(str, w)))
