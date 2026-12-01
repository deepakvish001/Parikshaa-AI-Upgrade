# Args: seed t mode. Prints one test: t, then for each test case a line with n and a line
# with the 2n heights.
# Modes:
#   small   - n from 1 to 5, heights from 1 to 20 (the brute checks it)
#   tiny    - n from 1 to 5, heights from 1400 to 1800
#   apart   - n tight pairs with big gaps between the pairs (the largest gap between
#             neighbours is never inside a pair)
#   equal   - all heights equal
#   rand    - random heights from 1 to 3000
#   mix     - each test case is apart, equal or rand
#   maxn    - 1 test case with n = 10^5
#   one     - every test case has n = 1
# The sum of 2n is at most 2 * 10^5 and every height is from 1 to 3000.
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
BUDGET = 200000
LIM = 3000


def apart(n):
    # the pairs sit on a ladder of levels whose steps are far bigger than the inside of
    # a pair; with many pairs, several pairs share 1 level
    levels = min(n, 1000)
    step = (LIM - 1) // levels
    inside = step // 4
    h = []
    for k in range(n):
        base = 1 + (k % levels) * step
        h.append(base)
        h.append(base + rng.randint(0, inside))
    rng.shuffle(h)
    return h


def case(kind, n):
    if kind == "apart":
        return apart(n)
    if kind == "equal":
        v = rng.randint(1, LIM)
        return [v] * (2 * n)
    return [rng.randint(1, LIM) for _ in range(2 * n)]


rows = []
if mode in ("small", "tiny"):
    for _ in range(t):
        n = rng.randint(1, 5)
        lo, hi = (1, 20) if mode == "small" else (1400, 1800)
        rows.append([rng.randint(lo, hi) for _ in range(2 * n)])
else:
    each = max(1, BUDGET // (2 * t))
    for _ in range(t):
        if mode == "one":
            rows.append(case(rng.choice(["rand", "equal", "rand"]), 1))
            continue
        n = rng.randint(1, each) if mode == "mix" else each
        kind = rng.choice(["apart", "equal", "rand"]) if mode == "mix" else ("rand" if mode == "maxn" else mode)
        rows.append(case(kind, n))
lines = [str(t)]
for h in rows:
    lines.append(str(len(h) // 2))
    lines.append(" ".join(map(str, h)))
print("\n".join(lines))
