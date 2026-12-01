# Args: seed total mode. Prints one input: t, then t tests ("n", then n weights; all equal but 1).
# total is the sum of n over all tests (for 1-test modes: the single n).
# Modes:
#   small  - up to 5 tiny tests, n 3..8, weights 1..6 (the brute checks these)
#   first  - the odd ladoo is always at position 1
#   second - the odd ladoo is always at position 2
#   heavy  - the odd ladoo is heavier than the rest
#   many   - 10^4 tests of n = 5, odd position anywhere
#   one    - 1 test of size total
#   random - random sizes, positions and weights
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
MAXW = 10**9


def split(total, lo, hi):
    sizes = []
    while total >= lo and len(sizes) < 10**4:
        s = min(total, rng.randint(lo, hi))
        if s < lo:
            break
        sizes.append(s)
        total -= s
    return sizes


def make(n, where, heavy=None, top=MAXW):
    w = rng.randint(1, top)
    o = rng.randint(1, top)
    while o == w:
        o = rng.randint(1, top)
    if heavy is not None and (o > w) != heavy:
        w, o = o, w
    a = [w] * n
    a[where] = o
    return a


tests = []
if mode == "small":
    for _ in range(rng.randint(1, 5)):
        n = rng.randint(3, 8)
        tests.append(make(n, rng.randrange(n), top=6))
elif mode in ("first", "second", "heavy"):
    for n in split(total, 3, 3000):
        where = 0 if mode == "first" else 1 if mode == "second" else rng.randrange(n)
        tests.append(make(n, where, heavy=True if mode == "heavy" else None))
else:
    if mode == "many":
        sizes = [5] * min(10**4, total // 5)
    elif mode == "one":
        sizes = [total]
    else:
        sizes = split(total, 3, 5000)
    for n in sizes:
        where = rng.choice([0, 1, 2, n - 1, rng.randrange(n)])
        tests.append(make(n, where, top=rng.choice([2, 100, MAXW])))
out = [str(len(tests))]
for a in tests:
    out.append(str(len(a)))
    out.append(" ".join(map(str, a)))
print("\n".join(out))
