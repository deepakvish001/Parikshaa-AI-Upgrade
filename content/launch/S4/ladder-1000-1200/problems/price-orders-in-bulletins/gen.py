# Args: seed n m k amax dmax lmode bmode. Prints one test: n m k, the n rates, m orders, k bulletins.
# Size note: the statement allows n, m and k up to 10^5 with rates and d up to 10^5, but the input
# (about 15 bytes per order and 12 per bulletin) and the output (up to 16 digits per rate) would
# pass the 900 KB test cap together. So the heaviest tests use n = 5 * 10^4, m = 1.5 * 10^4,
# k = 2.5 * 10^4 with small rates and d; the test with n = 10^5 has few orders and bulletins; and
# the test with the largest rates (about 5 * 10^10) has n = 5.
# lmode (order ranges l..r): random, wide (l in 1..5, r in n-4..n), point (l = r), prefix (l = 1)
# bmode (bulletins x..y):   random, wide (x in 1..3, y in m-2..m), single (x = y), all (1..m)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, k, amax, dmax = (int(x) for x in args[:6])
lmode = args[6] if len(args) > 6 else "random"
bmode = args[7] if len(args) > 7 else "random"
rng = random.Random(seed)


def rng_range(size, mode):
    if mode == "wide":
        lo, hi = rng.randint(1, min(5, size)), rng.randint(max(1, size - 4), size)
    elif mode == "point":
        lo = rng.randint(1, size)
        hi = lo
    elif mode == "prefix":
        lo, hi = 1, rng.randint(1, size)
    elif mode == "all":
        lo, hi = 1, size
    elif mode == "single":
        lo = rng.randint(1, size)
        hi = lo
    else:
        lo, hi = rng.randint(1, size), rng.randint(1, size)
    if lo > hi:
        lo, hi = hi, lo
    return lo, hi


lines = [f"{n} {m} {k}", " ".join(str(rng.randint(1, amax)) for _ in range(n))]
for _ in range(m):
    l, r = rng_range(n, lmode)
    lines.append(f"{l} {r} {rng.randint(1, dmax)}")
for _ in range(k):
    x, y = rng_range(m, bmode)
    lines.append(f"{x} {y}")
print("\n".join(lines))
