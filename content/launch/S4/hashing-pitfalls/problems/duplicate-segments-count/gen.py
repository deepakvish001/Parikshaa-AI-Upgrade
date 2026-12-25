# Args: seed n maxv d mode neg. Prints one test: n, then n segments "x1 y1 x2 y2".
# Coordinates are in -maxv..maxv when neg = 1, in 0..maxv when neg = 0.
# Size note: the statement allows n up to 10^5 and |coordinates| up to 10^9. A segment with 4 full
# coordinates takes up to 47 bytes, so 10^5 of them would pass the 900 KB test cap. The tests with
# n = 10^5 use coordinates 0..9 (at most 8 bytes per line); tests with negative 1-digit coordinates
# use n up to 7 * 10^4; tests with coordinates near 10^9 use n up to 1.8 * 10^4.
# The O(n^2) pair check in C++ takes about 15 s at n = 10^5 on this machine (limit 1 s).
# Segments are drawn from a pool of d different segments, each copy written as it is or turned round.
# Modes:
#   random  - pool of d random segments, each copy turned round with probability 1/2
#   turned  - every repeated copy is turned round (only reversals make pairs)
#   sumtrap - the pool holds groups of different segments with the same endpoint sums, like
#             (0, 0)-(2, 2) and (0, 2)-(2, 0): a key built from p + q mixes them up
#   perm    - different segments made of the same 4 numbers in different places (catches a key that
#             sorts all 4 numbers, adds them or xors them)
#   glued   - segments such as 1 23 4 5 and 12 3 4 5: the numbers written without a separator give
#             the same text
#   allsame - all n segments are the same 1 segment (both directions): n * (n - 1) / 2 pairs
#   unique  - d = n different segments, no pair at all
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv, d = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
neg = int(args[5]) if len(args) > 5 else 1
rng = random.Random(seed)
lo = -maxv if neg else 0


def point():
    return (rng.randint(lo, maxv), rng.randint(lo, maxv))


def seg():
    while True:
        p, q = point(), point()
        if p != q:
            return (p, q)


def ok(v):
    return lo <= v <= maxv


pool = []
if mode == "allsame":
    pool = [seg()]
elif mode == "unique":
    seen = set()
    while len(pool) < n:
        s = seg()
        k = tuple(sorted(s))
        if k not in seen:
            seen.add(k)
            pool.append(s)
elif mode == "sumtrap":
    # groups: A-B, then C-D with C = A + t, D = B - t (same sum), never the reverse of A-B
    tries = 0
    while len(pool) < d and tries < 100000:
        tries += 1
        (ax, ay), (bx, by) = seg()
        tx, ty = rng.randint(-3, 3), rng.randint(-3, 3)
        c, dd = (ax + tx, ay + ty), (bx - tx, by - ty)
        if (tx, ty) == (0, 0) or c == dd or (c, dd) == ((bx, by), (ax, ay)):
            continue
        if not all(ok(v) for v in c + dd):
            continue
        pool.append(((ax, ay), (bx, by)))
        pool.append((c, dd))
elif mode == "perm":
    while len(pool) < d:
        v = [rng.randint(lo, maxv) for _ in range(4)]
        for _ in range(6):
            rng.shuffle(v)
            s = ((v[0], v[1]), (v[2], v[3]))
            if s[0] != s[1]:
                pool.append(s)
elif mode == "glued":
    base = [(1, 23, 4, 5), (12, 3, 4, 5), (1, 2, 34, 5), (1, 2, 3, 45), (11, 1, 1, 2), (1, 11, 1, 2)]
    pool = [((a, b), (c, e)) for a, b, c, e in base]
else:
    pool = [seg() for _ in range(max(1, d))]

out = []
if mode == "unique":
    for s in pool:
        out.append(s if rng.random() < 0.5 else (s[1], s[0]))
else:
    used = set()
    for i in range(n):
        s = pool[i] if i < len(pool) else rng.choice(pool)
        k = tuple(sorted(s))
        if mode == "turned":
            s2 = (s[1], s[0]) if k in used else s
        else:
            s2 = s if rng.random() < 0.5 else (s[1], s[0])
        used.add(k)
        out.append(s2)
    rng.shuffle(out)
lines = [str(n)] + [f"{a[0]} {a[1]} {b[0]} {b[1]}" for a, b in out[:n]]
print("\n".join(lines))
