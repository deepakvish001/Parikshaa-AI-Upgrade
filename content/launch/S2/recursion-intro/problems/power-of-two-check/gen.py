# Args: seed t lo hi [mode]. Prints one test: t, then t numbers in lo..hi, one per line.
# Modes: random (default), powers (only powers of two), fake (2^k times an odd number > 1, k >= 1:
#        even but not a power of two), mixed (half powers, a quarter fake, a quarter random).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def power():
    ks = [k for k in range(61) if lo <= 2 ** k <= hi]
    return 2 ** rng.choice(ks)


def fake():
    while True:
        k = rng.randint(1, 59)
        top = hi // (2 ** k)
        if top < 3:
            continue
        o = rng.randint(1, (top - 1) // 2) * 2 + 1
        v = o * 2 ** k
        if lo <= v <= hi:
            return v


lines = [str(t)]
for _ in range(t):
    m = mode
    if mode == "mixed":
        r = rng.random()
        m = "powers" if r < 0.5 else ("fake" if r < 0.75 else "random")
    if m == "powers":
        v = power()
    elif m == "fake":
        v = fake()
    else:
        v = rng.randint(lo, hi)
    lines.append(str(v))
print("\n".join(lines))
