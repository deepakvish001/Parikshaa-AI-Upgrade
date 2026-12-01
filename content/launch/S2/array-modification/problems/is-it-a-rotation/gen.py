# Args: seed t n lo hi [mode]. Prints one test: t, then t cases of "n", the line a and the line b.
# Values are in lo..hi (lo < hi). Modes:
#   yes (b is a turned by a random k), no (a turn with one box after box 0 changed, so b[0] still fits),
#   period (a repeats a short block, so several k work), equal (every value the same),
#   slow (a = v v ... v w and b = v v ... v x: NO, and every k matches for a long stretch),
#   mix (default: each case picks yes, no or period), mixsmall (like mix, n random in 1..n).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmax, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "mix"
rng = random.Random(seed)


def other(v):
    while True:
        w = rng.randint(lo, hi)
        if w != v:
            return w


def case(n, kind):
    if kind == "equal":
        v = rng.randint(lo, hi)
        return [v] * n, [v] * n
    if kind == "slow":
        v, w, x = lo, lo + 1, lo + 2 if lo + 2 <= hi else lo + 1
        return [v] * (n - 1) + [w], [v] * (n - 1) + [x]
    if kind == "period":
        divs = [d for d in range(1, n) if n % d == 0] or [n]
        d = rng.choice(divs)
        block = [rng.randint(lo, hi) for _ in range(d)]
        a = block * (n // d)
    else:
        a = [rng.randint(lo, hi) for _ in range(n)]
    k = rng.randint(0, n - 1)
    b = a[k:] + a[:k]
    if kind == "no":
        j = rng.randint(1, n - 1) if n > 1 else 0
        b[j] = other(b[j])
    return a, b


lines = [str(t)]
for _ in range(t):
    n = rng.randint(1, nmax) if mode == "mixsmall" else nmax
    kind = rng.choice(["yes", "no", "period"]) if mode in ("mix", "mixsmall") else mode
    if kind == "slow" and n < 2:
        kind = "no"
    a, b = case(n, kind)
    lines += [str(n), " ".join(map(str, a)), " ".join(map(str, b))]
print("\n".join(lines))
