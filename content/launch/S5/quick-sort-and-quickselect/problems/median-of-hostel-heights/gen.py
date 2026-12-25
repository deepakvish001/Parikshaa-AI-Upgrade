# Args: seed t n lo hi [mode] [sizes]. Prints one test file with t lists of heights in lo..hi.
# sizes: fixed (every list has n heights, default) or var (each list has a random size 1..n).
# Modes: random (default), sorted, reversed (all different when the range allows it),
#        maxfirst (all different, sorted, then the largest moved to the front: a first-element pivot is
#        then always the largest of its range and the range shrinks by one per round),
#        allequal, few (4 different heights), organ (up then down),
#        evengap (even n, the two middle heights far apart, so lower and upper median differ).
# d: with chance 3/4 it is the exact distance from the lower median to some height of the list
# (so some students sit exactly d away), otherwise random in 0..(hi - lo) // 4.
# More mode: lowhalf (just over half the list is one height).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
sizes = args[6] if len(args) > 6 else "fixed"
rng = random.Random(seed)


def distinct(m):
    if hi - lo + 1 >= 2 * m:
        return rng.sample(range(lo, hi + 1), m)
    return [rng.randint(lo, hi) for _ in range(m)]


out = [str(t)]
for _ in range(t):
    m = n if sizes == "fixed" else rng.randint(1, n)
    if mode == "allequal":
        a = [rng.randint(lo, hi)] * m
    elif mode == "few":
        pool = [rng.randint(lo, hi) for _ in range(4)]
        a = [rng.choice(pool) for _ in range(m)]
    elif mode == "evengap":
        m += m % 2
        half = m // 2
        mid = (lo + hi) // 2
        a = [rng.randint(lo, mid - 1) for _ in range(half)] + [rng.randint(mid + 1, hi) for _ in range(half)]
        rng.shuffle(a)
    elif mode in ("sorted", "reversed", "maxfirst"):
        a = sorted(distinct(m))
        if mode == "reversed":
            a.reverse()
        elif mode == "maxfirst":
            a = [a[-1]] + a[:-1]
    else:
        a = [rng.randint(lo, hi) for _ in range(m)]
        if mode == "organ":
            a.sort()
            a = a[0::2] + a[1::2][::-1]
    if mode == "lowhalf":
        # just over half the students at one height, the rest much taller: ties around the median
        v = rng.randint(lo, (lo + hi) // 2)
        a = [v] * (m // 2 + 1) + [rng.randint(v + 1, hi) for _ in range(m - m // 2 - 1)]
        rng.shuffle(a)
    med = sorted(a)[(len(a) - 1) // 2]
    if rng.random() < 0.75:
        d = min(3000000, abs(rng.choice(a) - med))
    else:
        d = rng.randint(0, (hi - lo) // 4)
    out.append(f"{len(a)} {d}")
    out.append(" ".join(map(str, a)))
print("\n".join(out))
