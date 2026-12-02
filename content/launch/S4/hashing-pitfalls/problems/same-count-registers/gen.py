# Args: seed n maxv mode. Prints one test: n, the token register a[1..n], m, the plate register b[1..m].
# Size note: the statement allows n, m up to 10^5 and roll numbers up to 10^9. 2 * 10^5 numbers of 11 bytes
# would pass the 900 KB test cap, so the tests with n near 10^5 use maxv <= 999 (at most 4 bytes per number),
# and the tests with roll numbers near 10^9 use n up to 3 * 10^4.
# Modes (b always has at most 10^5 entries; keep n <= 99990 for the modes that add entries):
#   equal    - b is a shuffle of a: YES
#   random   - a and b drawn independently from 1..maxv
#   onediff  - b is a shuffle of a with 1 change: an entry removed, added, or turned into another roll
#   samesets - b is a shuffle of a plus 1 extra copy of a roll that is already there: same sets, counts differ
#   bonly    - b is a shuffle of a plus 1 roll that never appears in a (and is the smallest roll overall)
#   cache    - few small rolls, each written >= 128 times in both registers; 1 large roll differs.
#              Comparing 2 Integer counts with != in Java reports a small roll by mistake.
#   cacheyes - like cache, but nothing differs: YES
#   big      - roll numbers near 10^9, b a shuffle of a with the largest roll differing
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
LIM = 10**9


def shuffled(xs):
    ys = list(xs)
    rng.shuffle(ys)
    return ys


if mode == "random":
    a = [rng.randint(1, maxv) for _ in range(n)]
    b = [rng.randint(1, maxv) for _ in range(rng.randint(max(1, n - 2), n))]
elif mode in ("cache", "cacheyes"):
    # keys 1..k, each about n / k times (k chosen so every count is >= 128)
    k = max(1, min(maxv - 1, n // 130))
    a = [1 + (i % k) for i in range(n)]
    a = shuffled(a)
    b = shuffled(a)
    if mode == "cache":
        x = maxv
        a.append(x)
        b.append(x)
        b.append(x)
        n += 1
else:
    lo = 2 if mode == "bonly" else 1
    if mode == "big":
        a = [rng.randint(LIM - 10 * n, LIM) for _ in range(n)]
    else:
        a = [rng.randint(lo, maxv) for _ in range(n)]
    b = shuffled(a)
    if mode == "onediff":
        op = rng.randint(0, 2)
        if op == 0 and len(b) > 1:
            b.pop()
        elif op == 1:
            b.append(rng.randint(1, maxv))
        else:
            i = rng.randrange(len(b))
            old = b[i]
            new = old
            while new == old and maxv > 1:
                new = rng.randint(1, maxv)
            b[i] = new
    elif mode == "samesets":
        b.append(rng.choice(a))
        b = shuffled(b)
    elif mode == "bonly":
        b.append(1)
        b = shuffled(b)
    elif mode == "big":
        top = max(a)
        b = [x for x in b if x != top] + [top] * (a.count(top) + 1)
        b = shuffled(b)
print(len(a))
print(" ".join(map(str, a)))
print(len(b))
print(" ".join(map(str, b)))
