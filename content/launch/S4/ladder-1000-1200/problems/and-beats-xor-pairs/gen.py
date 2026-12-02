# Args: seed t total maxv mode. Prints one test: t player lists whose sizes add up to total.
# Size note: the statement allows the sizes to add up to 2 * 10^5 and codes up to 10^9, but
# 2 * 10^5 codes of 11 bytes would pass the 900 KB test cap. So the tests with total = 2 * 10^5
# use maxv <= 1023 (at most 5 bytes per code), and the tests with codes up to 10^9 use total <= 6 * 10^4.
# Modes:
#   random  - every code uniform in 0..maxv
#   samebit - every code has the bit length of maxv (all in one group: the answer is c * (c - 1) / 2)
#   zeros   - about half the codes are 0, the rest uniform in 1..maxv
#   powers  - every code is a power of two up to maxv, or 0
#   spread  - every code has a random bit length up to that of maxv (groups of similar size)
import random
import sys

args = sys.stdin.readline().split()
seed, t, total, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

# Split total into t positive sizes.
cuts = sorted(rng.sample(range(1, total), t - 1)) if t > 1 else []
sizes = [b - a for a, b in zip([0] + cuts, cuts + [total])]
top = maxv.bit_length()


def code():
    if mode == "samebit":
        lo = 1 << (top - 1) if top > 0 else 0
        return rng.randint(lo, maxv)
    if mode == "zeros":
        return 0 if rng.random() < 0.5 else rng.randint(1, maxv)
    if mode == "powers":
        b = rng.randint(0, top)
        return 0 if b == 0 else 1 << (b - 1)
    if mode == "spread":
        b = rng.randint(0, top)
        if b == 0:
            return 0
        return rng.randint(1 << (b - 1), min(maxv, (1 << b) - 1))
    return rng.randint(0, maxv)


lines = [str(t)]
for s in sizes:
    lines.append(str(s))
    lines.append(" ".join(str(code()) for _ in range(s)))
print("\n".join(lines))
