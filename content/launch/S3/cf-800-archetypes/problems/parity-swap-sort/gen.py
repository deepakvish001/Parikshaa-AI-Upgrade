# Args: seed t mode. Prints one test: t, then for each row a line with n and a line with
# the n weights.
# Modes:
#   small   - n from 1 to 7, weights from 1 to 6 (many repeats; the brute checks it)
#   tiny    - n from 1 to 8, weights from 1 to 20
#   good    - the evens in sorted order and the odds in sorted order, mixed at random
#             (answer YES)
#   far     - like good, then 2 weights of the same kind far apart are exchanged, so the
#             wrong pair is never a pair of neighbours (answer NO)
#   dup     - like good, but weights from a small range, so equal weights repeat (YES)
#   mix     - each row is good, far, dup or fully random
#   onekind - every weight even, or every weight odd; random or sorted
#   one     - every row has n = 1
# The sum of n is at most 10^5 and every weight is at most 10^6.
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
BUDGET = 100000
LIM = 10 ** 6


def good(n, hi):
    ne = rng.randint(0, n)
    ev = sorted(2 * rng.randint(1, hi // 2) for _ in range(ne))
    od = sorted(2 * rng.randint(0, (hi - 1) // 2) + 1 for _ in range(n - ne))
    kinds = [0] * ne + [1] * (n - ne)
    rng.shuffle(kinds)
    i = j = 0
    a = []
    for k in kinds:
        if k == 0:
            a.append(ev[i]); i += 1
        else:
            a.append(od[j]); j += 1
    return a


def far(n, hi):
    a = good(n, hi)
    for _ in range(50):
        p, q = sorted(rng.sample(range(n), 2)) if n >= 2 else (0, 0)
        if p != q and a[p] % 2 == a[q] % 2 and a[p] != a[q] and q - p >= 2 and any(a[k] % 2 != a[p] % 2 for k in range(p + 1, q)):
            a[p], a[q] = a[q], a[p]
            return a
    # fallback: put an even weight between 2 odd weights in the wrong order
    a = good(max(n - 3, 0), hi)
    pos = rng.randint(0, len(a))
    big = 2 * rng.randint(hi // 4, (hi - 1) // 2) + 1
    return a[:pos] + [big, 2 * rng.randint(1, hi // 2), 1] + a[pos:]


def onekind(n, hi):
    par = rng.randint(0, 1)
    a = [2 * rng.randint(1, hi // 2) - par for _ in range(n)]
    if rng.random() < 0.5:
        a.sort()
    return a


rows = []
if mode in ("small", "tiny"):
    for _ in range(t):
        if mode == "small":
            n = rng.randint(1, 7)
            rows.append([rng.randint(1, 6) for _ in range(n)])
        else:
            n = rng.randint(1, 8)
            kind = rng.choice(["rand", "good", "far", "onekind"])
            if kind == "rand" or n < 3:
                rows.append([rng.randint(1, 20) for _ in range(n)])
            elif kind == "good":
                rows.append(good(n, 20))
            elif kind == "far":
                rows.append(far(n, 20)[:8])
            else:
                rows.append(onekind(n, 20))
else:
    each = max(1, BUDGET // t)
    for _ in range(t):
        if mode == "one":
            rows.append([rng.randint(1, LIM)])
            continue
        n = rng.randint(1, each) if mode == "mix" else each
        kind = rng.choice(["good", "far", "dup", "rand"]) if mode == "mix" else mode
        if kind == "good":
            rows.append(good(n, LIM))
        elif kind == "far":
            rows.append(far(max(n, 3), LIM)[:each] if n >= 3 else good(n, LIM))
        elif kind == "dup":
            rows.append(good(n, rng.choice([4, 10, 30])))
        elif kind == "onekind":
            rows.append(onekind(n, LIM))
        else:
            rows.append([rng.randint(1, LIM) for _ in range(n)])
lines = [str(t)]
for a in rows:
    lines.append(str(len(a)))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
