# Args: seed total mode. Prints one input: t, then t tests ("n", then n colours).
# total is the sum of n over all tests (for 1-test modes: the single n).
# Modes:
#   small  - up to 5 tiny tests, colours 1..4 (the brute checks these)
#   ties   - several colours share the top count
#   last   - the most common colour is the largest colour of its test
#   many   - 10^4 tests of n = 10: clearing a table of 10^6 cells per test is too slow
#   one    - 1 test of size total, colours from a random number of values up to 10^6
#   random - random sizes and colour ranges
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
MAXC = 10**6


def split(total, lo, hi):
    sizes = []
    while total > 0 and len(sizes) < 10**4:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


def palette(k):
    return rng.sample(range(1, MAXC + 1), k)


tests = []
if mode == "small":
    for _ in range(rng.randint(1, 5)):
        n = rng.randint(1, 10)
        tests.append([rng.randint(1, 4) for _ in range(n)])
elif mode == "ties":
    for n in split(total, 2, 3000):
        top = rng.randint(1, max(1, n // 3))
        k = rng.randint(2, max(2, n // top)) if n // top >= 2 else 1
        rest = n - k * top
        cols = palette(k + rest)
        c = []
        for v in cols[:k]:
            c += [v] * top
        j = k
        while rest > 0:
            s = 1 if top == 1 else min(rest, rng.randint(1, top - 1))
            c += [cols[j]] * s
            j += 1
            rest -= s
        rng.shuffle(c)
        tests.append(c)
elif mode == "last":
    for n in split(total, 1, 3000):
        k = rng.randint(1, 6)
        cols = sorted(palette(k))
        c = [rng.choice(cols[:-1]) if k > 1 and rng.random() < 0.5 else cols[-1] for _ in range(n)]
        rng.shuffle(c)
        tests.append(c)
else:
    if mode == "many":
        sizes = [10] * min(10**4, total // 10)
    elif mode == "one":
        sizes = [total]
    else:
        sizes = split(total, 1, 6000)
    for n in sizes:
        k = rng.choice([1, 2, 5, 50, max(1, n // 3), n])
        cols = palette(min(k, n))
        tests.append([rng.choice(cols) for _ in range(n)])
out = [str(len(tests))]
for c in tests:
    out.append(str(len(c)))
    out.append(" ".join(map(str, c)))
print("\n".join(out))
