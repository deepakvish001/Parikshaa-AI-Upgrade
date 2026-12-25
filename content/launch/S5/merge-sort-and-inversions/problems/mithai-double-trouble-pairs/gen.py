# Args: seed n lo hi [mode]. Prints one test: n numbers in lo..hi (inside -2*10^9..2*10^9).
# Modes: random (default), sorted, reversed,
#        doubles (numbers from {±1, ±2, ±4, ..., ±2^k} times a base: many pairs with a[i] = 2 * a[j] exactly,
#                 which do not count),
#        negneighbours (pairs like -3 followed by -2: smaller than a[j] but above 2 * a[j]),
#        big (half of the numbers are above 1.1 * 10^9 in size, so 2 * a[j] needs 64 bits),
#        offbyone (pairs 2y + 1 or 2y - 1 followed by y: halving a[i] instead of doubling a[j] rounds wrong).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LIM = 2 * 10**9


def clamp(v):
    return max(lo, min(hi, v))


if mode == "sorted":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
elif mode == "reversed":
    a = sorted((rng.randint(lo, hi) for _ in range(n)), reverse=True)
elif mode == "doubles":
    base = rng.randint(1, 3)
    pool = []
    p = base
    while p <= max(abs(lo), abs(hi)):
        pool += [p, -p]
        p *= 2
    pool = [x for x in pool if lo <= x <= hi] or [lo]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "negneighbours":
    a = []
    while len(a) < n:
        x = rng.randint(max(lo, -10**9) // 1, -2) if lo < -1 else rng.randint(lo, hi)
        # x followed by a number between x and x / 2: smaller in a merge, but still above 2 * a[j]
        y = rng.randint(x, x // 2) if x < -1 else x
        a += [clamp(x), clamp(y)]
    a = a[:n]
elif mode == "offbyone":
    y0 = rng.randint(3, 50)
    a = []
    while len(a) < n:
        y = rng.choice([-1, 1]) * rng.randint(y0, y0 + 3)
        a += [clamp(2 * y + rng.choice([-1, 1])), clamp(y)]
    a = a[:n]
elif mode == "big":
    a = []
    for _ in range(n):
        if rng.random() < 0.5:
            s = rng.choice([-1, 1])
            v = s * rng.randint(1100000000, LIM)
        else:
            v = rng.randint(-10**6, 10**6)
        a.append(clamp(v))
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
