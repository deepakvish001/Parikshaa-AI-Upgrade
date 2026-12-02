# Args: seed t n k maxv mode. Prints t tests, each with n wagons (so the sum of n is t * n).
# k = 0 means: pick k at random from 1..n for every test. k > n is cut down to n.
# Size note: the statement allows the sum of n up to 2 * 10^5 and loads up to 10^9, but
# 2 * 10^5 loads of 11 bytes would pass the 900 KB test cap. So the tests with a sum of n of
# 2 * 10^5 use maxv = 99 (at most 3 bytes per load), and the tests with loads up to 10^9 keep
# the sum of n at most 6 * 10^4.
# Modes:
#   random - every load uniform in 1..maxv (almost always NO when n is large)
#   yes    - a sorted line, then every group (same position mod k) shuffled: always YES
#   near   - like yes, then 2 neighbouring wagons from different groups swapped: usually NO
#   dup    - like yes, with only a few different loads, so many equal neighbours: YES
#   mixed  - each test picks yes, near or random
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, k, maxv = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def build(n, k, kind):
    if kind == "random":
        return [rng.randint(1, maxv) for _ in range(n)]
    top = min(maxv, 3) if kind == "dup" else maxv
    a = sorted(rng.randint(1, top) for _ in range(n))
    for r in range(k):
        g = a[r::k]
        rng.shuffle(g)
        a[r::k] = g
    if kind == "near" and k < n and n >= 2:
        # Wagons i and i + 1 are in different groups when k >= 2; with k = 1 this stays YES.
        i = rng.randint(0, n - 2)
        a[i], a[i + 1] = a[i + 1], a[i]
    return a


print(t)
for _ in range(t):
    kk = rng.randint(1, n) if k == 0 else min(k, n)
    kind = rng.choice(["yes", "near", "random"]) if mode == "mixed" else mode
    a = build(n, kk, kind)
    print(n, kk)
    print(" ".join(map(str, a)))
