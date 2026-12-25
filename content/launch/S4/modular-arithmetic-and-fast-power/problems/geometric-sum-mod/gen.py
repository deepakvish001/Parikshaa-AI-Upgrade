# Args: seed q maxr maxn mode. Prints one test: q, then q lines "r n" (0 <= r <= maxr, 0 <= n <= maxn).
# Size note: q is at most 10^4 and a line is at most 39 bytes, so the largest test is about 400 KB.
# Modes:
#   random - r uniform in 0..maxr, n uniform in 0..maxn
#   one    - r = 1 + k * M for k >= 0 (r is 1 mod M, so the formula's r - 1 is 0 mod M)
#   zero   - r = k * M (r is 0 mod M, so r^(n+1) - 1 is -1 mod M), with a few n = 0
#   mix    - each line picks random / one / zero / small r (0..3) at random
#   period - r random, n = k * (M - 1) + d or k * M + d with small d (catches n reduced by the wrong modulus)
#   minus  - r = M - 1 + k * M (r is -1 mod M: the sum is 1 or 0 by the parity of n)
#   hugen  - n in the top 10^6 below maxn, r random
import random
import sys

M = 1000000007
args = sys.stdin.readline().split()
seed, q, maxr, maxn = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def one_r():
    return 1 + M * rng.randint(0, max(0, (maxr - 1) // M))


def zero_r():
    return M * rng.randint(0, max(0, maxr // M))


lines = []
for _ in range(q):
    n = rng.randint(0, maxn)
    kind = mode
    if mode == "mix":
        kind = rng.choice(["random", "one", "zero", "small"])
    if kind == "one":
        r = one_r()
    elif kind == "zero":
        r = zero_r()
        if rng.random() < 0.2:
            n = 0
    elif kind == "period":
        r = rng.randint(0, maxr)
        base = rng.choice([M - 1, M])
        n = base * rng.randint(1, maxn // base - 1) + rng.randint(-2, 2)
    elif kind == "minus":
        r = M - 1 + M * rng.randint(0, (maxr - M + 1) // M)
    elif kind == "small":
        r = rng.randint(0, min(3, maxr))
    elif kind == "hugen":
        r = rng.randint(0, maxr)
        n = rng.randint(max(0, maxn - 10 ** 6), maxn)
    else:
        r = rng.randint(0, maxr)
    lines.append(f"{r} {n}")
print(q)
print("\n".join(lines))
