# Args: seed n maxv mode [d]. Prints one test: "n", then the n badge numbers b[1..n].
# Size note: the statement allows n up to 10^5 and badges up to 10^9, but 10^5 values of 11 bytes
# would pass the 900 KB test cap. So the tests with n = 10^5 use maxv <= 10^6 (at most 8 bytes per
# value), and the tests with badges up to 10^9 use n up to 7 * 10^4.
# Modes:
#   pool     - d distinct badges from 1..maxv, each draw picks one of them (uneven weights)
#   same     - every badge is the same number (the answer count is n)
#   distinct - n different badges (every count is 1, the answer is the smallest badge)
#   tiedesc  - several rare badges seen exactly twice, first met from the largest to the smallest;
#              every other badge is seen at least 3 times (catches "first seen wins the tie")
#   lastbig  - every badge is seen at least twice, except the largest badge, seen once
#              (catches a sort-and-count loop that forgets the last run)
#   multi    - every badge is seen at least 2 times, counts uneven
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "pool"
d = int(args[4]) if len(args) > 4 else max(1, n // 10)
rng = random.Random(seed)


def distinct_values(k, lo=1, hi=None):
    hi = maxv if hi is None else hi
    k = min(k, hi - lo + 1)
    got = set()
    while len(got) < k:
        got.add(rng.randint(lo, hi))
    return list(got)


if mode == "same":
    v = rng.randint(1, maxv)
    b = [v] * n
elif mode == "distinct":
    b = distinct_values(n)
    rng.shuffle(b)
elif mode == "tiedesc":
    rare = sorted(distinct_values(min(d, n // 2)), reverse=True)
    others = [x for x in distinct_values(max(1, (n - 2 * len(rare)) // 3) + len(rare)) if x not in set(rare)]
    # first the rare ones, largest first, then the rest shuffled behind them
    head = list(rare)
    rest = list(rare)
    left = n - 2 * len(rare)
    pool = others[: max(1, left // 3)]
    cnt = {x: 3 for x in pool}
    extra = left - 3 * len(pool)
    while extra > 0:
        cnt[rng.choice(pool)] += 1
        extra -= 1
    while extra < 0:
        x = rng.choice(pool)
        if cnt[x] > 3:
            cnt[x] -= 1
            extra += 1
        else:
            break
    for x, c in cnt.items():
        rest += [x] * c
    rng.shuffle(rest)
    b = (head + rest)[:n]
elif mode in ("lastbig", "multi"):
    k = max(1, min(d, (n - 1) // 2))
    vals = distinct_values(k + 1)
    vals.sort()
    big = vals[-1]
    vals = vals[:-1]
    cnt = {x: 2 for x in vals}
    left = n - 2 * len(vals) - (1 if mode == "lastbig" else 0)
    for _ in range(left):
        cnt[rng.choice(vals)] += 1
    b = []
    for x, c in cnt.items():
        b += [x] * c
    if mode == "lastbig":
        b.append(big)
    rng.shuffle(b)
    b = b[:n]
else:
    vals = distinct_values(d)
    w = [rng.randint(1, 50) for _ in vals]
    b = rng.choices(vals, weights=w, k=n)
print(len(b))
print(" ".join(map(str, b)))
