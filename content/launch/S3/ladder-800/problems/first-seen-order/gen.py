# Args: seed total mode. Prints one input: t, then t tests ("n", then n member numbers).
# total is the sum of n over all tests (for 1-test modes: the single n).
# Modes:
#   small    - up to 5 tests, n <= 8, numbers 1..6 (the brute checks these)
#   desc     - members first arrive in decreasing order: sorted output is the reverse
#   distinct - 1 test, every number different, up to 10^6 (a count per number by rescanning is too slow)
#   few      - 1 test, a handful of members delivering many cans
#   many     - many small tests with large, scattered numbers
#   random   - random sizes and number ranges
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
BIG = 10**9


def split(total, lo, hi):
    sizes = []
    while total > 0 and len(sizes) < 10**4:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


def palette(k, hi):
    return rng.sample(range(1, hi + 1), k)


tests = []
if mode == "small":
    for _ in range(rng.randint(1, 5)):
        n = rng.randint(1, 8)
        tests.append([rng.randint(1, 6) for _ in range(n)])
elif mode == "desc":
    for n in split(total, 1, 4000):
        k = rng.randint(1, max(1, n // 2))
        pal = sorted(palette(k, rng.choice([1000, 10**6, BIG]) if k <= 1000 else rng.choice([10**6, BIG])), reverse=True)
        a = list(pal) + [rng.choice(pal) for _ in range(n - k)]
        tests.append(a[:n])
elif mode == "distinct":
    tests.append(palette(total, 10**6))
elif mode == "few":
    pal = palette(rng.randint(2, 8), BIG)
    tests.append([rng.choice(pal) for _ in range(total)])
elif mode == "many":
    for n in split(total, 1, 12):
        pal = palette(rng.randint(1, n), BIG)
        tests.append([rng.choice(pal) for _ in range(n)])
else:
    for n in split(total, 1, 5000):
        k = rng.randint(1, n)
        pal = palette(k, rng.choice([50, 10**5, BIG]) if k <= 50 else rng.choice([10**5, BIG]))
        tests.append([rng.choice(pal) for _ in range(n)])
out = [str(len(tests))]
for a in tests:
    out.append(str(len(a)))
    out.append(" ".join(map(str, a)))
print("\n".join(out))
