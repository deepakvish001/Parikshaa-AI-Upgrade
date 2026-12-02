# Args: seed t lo hi split xmode. Prints one test: t, then t lines "a b x" with a + b uniform in lo..hi.
# The caller keeps t * hi <= 5 * 10^5 (the sum of a + b). Let m = min(a, b); a string exists when x <= 2m.
# split (how the length n = a + b is shared):
#   rand - a uniform in 0..n
#   eq   - a and b as equal as possible
#   one  - one letter has exactly 1 copy (which one is random)
#   zero - one letter has 0 copies (every x is -1)
#   skew - the smaller letter has about n / 10 copies
#   mix  - each case picks one of the splits above
# xmode (how x is chosen, always 1 <= x <= n - 1):
#   rand - uniform in 1..n - 1
#   ok   - uniform in 1..min(2m, n - 1) when possible
#   max  - x = min(2m, n - 1), the largest possible
#   over - x = 2m + 1 when that is below n (the answer is -1)
#   one  - x = 1
#   low  - x uniform in 1..min(n - 1, 5): long first runs
#   mix  - each case picks one of the modes above
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
split = args[4] if len(args) > 4 else "rand"
xmode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)


def make_split(n, sp):
    if sp == "rand":
        a = rng.randint(0, n)
    elif sp == "eq":
        a = n // 2 + (n % 2) * rng.randint(0, 1)
    elif sp == "one":
        a = 1 if rng.randint(0, 1) else n - 1
    elif sp == "zero":
        a = 0 if rng.randint(0, 1) else n
    elif sp == "skew":
        k = max(1, n // 10)
        a = k if rng.randint(0, 1) else n - k
    else:
        raise SystemExit("unknown split " + sp)
    return a, n - a


def make_x(n, m, xm):
    top = min(2 * m, n - 1)
    if xm == "rand":
        return rng.randint(1, n - 1)
    if xm == "ok":
        return rng.randint(1, top) if top >= 1 else rng.randint(1, n - 1)
    if xm == "max":
        return top if top >= 1 else 1
    if xm == "over":
        return 2 * m + 1 if 2 * m + 1 <= n - 1 else rng.randint(1, n - 1)
    if xm == "one":
        return 1
    if xm == "low":
        return rng.randint(1, min(n - 1, 5))
    raise SystemExit("unknown xmode " + xm)


lines = [str(t)]
for _ in range(t):
    n = rng.randint(max(2, lo), hi)
    sp = rng.choice(["rand", "eq", "one", "zero", "skew"]) if split == "mix" else split
    a, b = make_split(n, sp)
    xm = rng.choice(["rand", "ok", "ok", "max", "over", "one", "low"]) if xmode == "mix" else xmode
    lines.append(f"{a} {b} {make_x(n, min(a, b), xm)}")
sys.stdout.write("\n".join(lines) + "\n")
