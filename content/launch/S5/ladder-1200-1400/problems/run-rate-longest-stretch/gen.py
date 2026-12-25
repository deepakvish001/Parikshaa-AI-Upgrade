# Args: seed n target mode. Prints one test with runs in 0..100000.
# Modes: random (runs around the target), dip (a long bad patch, then a very good patch at the end:
#        the best stretch starts early), exact (many stretches with average exactly the target),
#        low (almost every day below the target: short or no answer), high (every day at least the
#        target: the whole season), drift (a slow wave up and down), big (target near 10^5 with
#        runs near 0 and 10^5), climb (runs near 10^5 every day but the last: the prefix sums
#        of r - T climb past 2^31), valley (runs near 0 for the first half and near 10^5
#        for the second: the prefix sums of r - T fall to about -2.5 * 10^9 and climb back),
#        twopeaks (two huge days far apart among days just below: windows of many lengths in
#        between do not exist, so binary search on the length goes wrong),
#        exactlong (runless days, then a long middle stretch with average exactly T, then
#        runless days again: needing "above T" loses the answer). target must be <= 10000.
import random
import sys

args = sys.stdin.readline().split()
seed, n, target = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 100000
T = target


def clip(v):
    return max(0, min(M, v))


if mode == "dip":
    k = n // 2
    r = [clip(T - rng.randint(1, max(1, T))) for _ in range(k)]
    deficit = sum(T - x for x in r)
    rest = n - k
    per = (deficit + rest * T) // max(1, rest) + 1
    r += [clip(per + rng.randint(-1, 1)) for _ in range(rest)]
elif mode == "exact":
    r = []
    while len(r) < n:
        d = rng.randint(0, min(T, M - T))
        r += [T - d, T + d]
    r = r[:n]
elif mode == "low":
    r = [clip(T - rng.randint(1, 50)) if rng.random() < 0.97 else clip(T + rng.randint(0, 100)) for _ in range(n)]
elif mode == "high":
    r = [clip(T + rng.randint(0, 50)) for _ in range(n)]
elif mode == "drift":
    r = [clip(T + int(60 * ((i % 400) - 200) / 200) + rng.randint(-5, 5)) for i in range(n)]
elif mode == "big":
    r = [M if rng.random() < 0.5 else 0 for _ in range(n)]
elif mode == "climb":
    r = [M - rng.randint(0, 10) for _ in range(n - 1)] + [0]
elif mode == "valley":
    h = n // 2
    r = [rng.randint(0, 10) for _ in range(h)] + [M - rng.randint(0, 10) for _ in range(n - h)]
elif mode == "twopeaks":
    r = [T - 5] * n
    a = rng.randint(n // 10, n // 5)
    r[a] = T + 80000
    r[a + 3 * n // 10 + rng.randint(0, 100)] = T + 80000
elif mode == "exactlong":
    a = rng.randint(n // 5, 2 * n // 5)
    mid = []
    for _ in range(n // 5):
        d = rng.randint(1, min(T, M - T))
        mid += [T + d, T - d]
    r = [0] * a + mid + [0] * (n - a - len(mid))
else:
    r = [clip(T + rng.randint(-20, 20)) for _ in range(n)]
print(n, T)
print(" ".join(map(str, r)))
