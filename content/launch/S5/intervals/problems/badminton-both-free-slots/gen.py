# Args: seed t n m maxv [mode]. Prints one test with t cases.
# n = 0 (or m = 0) picks a random size in 1..6 for every case. Values are in 0..maxv.
# A clean list is made from 2k distinct sorted values: (v0, v1), (v2, v3), ... so slots never touch.
# Modes: random (default, both lists random),
#        touch (Kabir's ends are mostly taken from Meera's ends: many slots that only touch),
#        long (one of the two has a few long slots that meet many short slots of the other),
#        same (both lists are equal), apart (Kabir's slots fit in Meera's gaps: no common slot).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, m0, maxv = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def clean(k, pool=None):
    if pool is None:
        k = min(k, (maxv + 1) // 2)
        vals = sorted(rng.sample(range(0, maxv + 1), 2 * k))
    else:
        pool = sorted(set(pool))
        k = min(k, len(pool) // 2)
        vals = sorted(rng.sample(pool, 2 * k))
    return [(vals[2 * i], vals[2 * i + 1]) for i in range(k)]


def case(n, m):
    if mode == "touch":
        a = clean(n)
        ends = [x for s in a for x in s]
        extra = [rng.randint(0, maxv) for _ in range(m)]
        pool = ends + extra
        b = clean(m, pool)
        if not b:
            b = clean(m)
        return a, b
    if mode == "long":
        a = clean(n)
        b = clean(max(1, m // 20) if m > 20 else max(1, min(m, 2)))
        return (a, b) if rng.random() < 0.5 else (b, a)
    if mode == "same":
        a = clean(n)
        return a, list(a)
    if mode == "apart":
        a = clean(n)
        gaps = [(a[i][1], a[i + 1][0]) for i in range(len(a) - 1)]
        if a[0][0] > 0:
            gaps.append((0, a[0][0]))
        if a[-1][1] < maxv:
            gaps.append((a[-1][1], maxv))
        gaps.sort()
        b = []
        for g in gaps[:m]:
            l = rng.randint(g[0], g[1] - 1)
            r = rng.randint(l + 1, g[1])
            if b and l <= b[-1][1]:
                continue
            b.append((l, r))
        if not b:
            b = [gaps[0]] if gaps else clean(1)
        return a, b
    return clean(n), clean(m)


lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 6)
    m = m0 if m0 > 0 else rng.randint(1, 6)
    a, b = case(n, m)
    lines.append(f"{len(a)} {len(b)}")
    for l, r in a + b:
        lines.append(f"{l} {r}")
print("\n".join(lines))
