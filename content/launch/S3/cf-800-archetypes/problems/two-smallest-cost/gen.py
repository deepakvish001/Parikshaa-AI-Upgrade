# Args: seed total mode. Prints one input: t, then t tests ("n", n prices, n stalls).
# total is the sum of n over all tests (for 1-test modes: the single n).
# Modes:
#   small    - up to 5 tiny tests, prices 1..10, at most 3 stalls (the brute checks these)
#   trap     - the 3 cheapest items share a stall: "swap in the third cheapest" fails
#   onestall - many tests where every item is from 1 stall (-1), mixed with normal ones
#   big      - prices near 2*10^9: an int total overflows
#   many     - tests of n = 5, as many as fit
#   one      - 1 test of size total, random prices and stalls
#   random   - random sizes, prices and stall counts
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
MAXA = 2 * 10**9


def split(total, lo, hi):
    sizes = []
    while total > 0 and len(sizes) < 10**4:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


tests = []
if mode == "small":
    for _ in range(rng.randint(1, 5)):
        n = rng.randint(1, 8)
        k = rng.randint(1, min(n, 3))
        tests.append(([rng.randint(1, 10) for _ in range(n)], [rng.randint(1, k) for _ in range(n)]))
elif mode == "trap":
    for n in split(total, 4, 2000):
        if n < 4:
            continue
        low = sorted(rng.randint(1, 10**6) for _ in range(3))
        s = rng.randint(1, n)
        o = s % n + 1
        a = low + [rng.randint(low[2] + 1, MAXA) for _ in range(n - 3)]
        c = [s, s, s] + [rng.choice([s, o, rng.randint(1, n)]) for _ in range(n - 3)]
        if all(x == s for x in c):
            c[-1] = o
        p = list(range(n))
        rng.shuffle(p)
        tests.append(([a[i] for i in p], [c[i] for i in p]))
elif mode == "onestall":
    for n in split(total, 1, 50):
        s = rng.randint(1, n)
        a = [rng.randint(1, MAXA) for _ in range(n)]
        c = [s] * n
        if rng.random() < 0.3 and n >= 2:
            c[rng.randrange(n)] = s % n + 1
        tests.append((a, c))
else:
    sizes = [5] * min(10**4, total // 5) if mode == "many" else split(total, 1, 6000)
    if mode == "big":
        sizes = split(total, 2, 20000)
    if mode == "one":
        sizes = [total]
    for n in sizes:
        k = rng.choice([1, 2, 3, n, max(1, n // 2)])
        if mode == "big":
            a = [rng.randint(MAXA - 10**6, MAXA) for _ in range(n)]
        else:
            a = [rng.randint(1, rng.choice([10, 1000, MAXA])) for _ in range(n)]
        tests.append((a, [rng.randint(1, k) for _ in range(n)]))
out = [str(len(tests))]
for a, c in tests:
    out.append(str(len(a)))
    out.append(" ".join(map(str, a)))
    out.append(" ".join(map(str, c)))
print("\n".join(out))
