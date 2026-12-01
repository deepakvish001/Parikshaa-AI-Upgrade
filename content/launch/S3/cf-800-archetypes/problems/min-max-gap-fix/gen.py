# Args: seed t mode. Prints one test: t, then for each test case a line with n and a line
# with the n positions.
# Modes:
#   small   - n from 1 to 6, positions from -10 to 10 (the brute checks it)
#   tiny    - n from 1 to 8, positions from -10 to 10 with an extreme tent at
#             -2 * 10^9 or 2 * 10^9 now and then (the brute checks it)
#   west    - a group of tents and 1 far tent on the west side
#   east    - a group of tents and 1 far tent on the east side
#   big     - positions near -2 * 10^9 and 2 * 10^9: differences pass 2^31
#   maxn    - 1 test case with n = 2 * 10^5, positions from -99 to 99 and 1 far tent
#   mix     - each test case is west, east, big or fully random
#   one     - every test case has n = 1
#   two     - every test case has n = 2
# Test cases with positions up to 2 * 10^9 in size use at most 80000 tents in all, so
# that the input stays under 1 MiB.
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
LIM = 2 * 10 ** 9
BUDGET = 200000 if mode == "maxn" else 80000


def group(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def outlier(n, side, lo, hi):
    a = group(n - 1, lo, hi)
    far = rng.randint(hi + 1, LIM) if side == "east" else rng.randint(-LIM, lo - 1)
    a.insert(rng.randint(0, n - 1), far)
    return a


def case(kind, n):
    if n <= 2 and kind in ("west", "east"):
        kind = "rand"
    if kind in ("west", "east"):
        c = rng.randint(-LIM // 2, LIM // 2)
        w = rng.choice([10, 10 ** 4, 10 ** 8])
        return outlier(n, kind, c - w, c + w)
    if kind == "big":
        side = rng.choice(["west", "east", "both"])
        if side == "both":
            return [rng.choice([-1, 1]) * rng.randint(LIM - 10 ** 6, LIM) for _ in range(n)]
        if side == "east":
            return group(n - 1, -LIM, -LIM + 10 ** 6) + [rng.randint(LIM - 10 ** 6, LIM)] if n > 1 else [LIM]
        return [rng.randint(-LIM, -LIM + 10 ** 6)] + group(n - 1, LIM - 10 ** 6, LIM) if n > 1 else [-LIM]
    return group(n, -LIM, LIM)


rows = []
if mode in ("small", "tiny"):
    for _ in range(t):
        n = rng.randint(1, 6 if mode == "small" else 8)
        a = group(n, -10, 10)
        if mode == "tiny" and rng.random() < 0.5:
            a[rng.randrange(n)] = rng.choice([-LIM, LIM])
        rows.append(a)
else:
    each = max(1, BUDGET // t)
    for _ in range(t):
        if mode == "one":
            rows.append([rng.randint(-LIM, LIM)])
            continue
        if mode == "two":
            rows.append(group(2, -LIM, LIM))
            continue
        if mode == "maxn":
            a = group(each - 1, -99, 99)
            a.insert(rng.randint(0, each - 1), rng.choice([-LIM, LIM]))
            rows.append(a)
            continue
        n = rng.randint(1, each) if mode == "mix" else each
        kind = rng.choice(["west", "east", "big", "rand"]) if mode == "mix" else mode
        rows.append(case(kind, n))
lines = [str(t)]
for a in rows:
    lines.append(str(len(a)))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
