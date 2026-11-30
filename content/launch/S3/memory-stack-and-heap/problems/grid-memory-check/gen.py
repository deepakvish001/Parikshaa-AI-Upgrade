# Args: seed t mode. Prints one test.
# Modes:
#   small   - r, c in 1..1000 (every plan fits)
#   random  - r, c anywhere in 1..10^6, any type
#   near    - r * c * size within a few cells of 268435456 (the 256 MB line)
#   decimal - r * c * size between 256000001 and 268435456 (fits, but not under 1 MB = 10^6)
#   over32  - r * c * size above 2^31 - 1 (breaks 32-bit products)
import random
import sys

SIZES = {"char": 1, "int": 4, "long": 8, "double": 8}
LIMIT = 256 * 1024 * 1024
MAXV = 10 ** 6
args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def plan():
    name = rng.choice(list(SIZES))
    s = SIZES[name]
    if mode == "small":
        return rng.randint(1, 1000), rng.randint(1, 1000), name
    if mode == "near":
        cells = LIMIT // s
        while True:
            r = rng.randint(cells // MAXV + 1, min(MAXV, cells))
            c = cells // r + rng.choice([-1, 0, 0, 1])
            if 1 <= c <= MAXV:
                return r, c, name
    if mode == "decimal":
        while True:
            r = rng.randint(256, min(MAXV, (LIMIT - 256 * 10 ** 6) // s))
            lo = (256 * 10 ** 6 + r * s) // (r * s)
            hi = LIMIT // (r * s)
            if lo <= hi and hi <= MAXV:
                return r, rng.randint(lo, hi), name
    if mode == "over32":
        while True:
            r, c = rng.randint(10 ** 4, MAXV), rng.randint(10 ** 4, MAXV)
            if r * c * s > 2 ** 31 - 1:
                return r, c, name
    return rng.randint(1, MAXV), rng.randint(1, MAXV), name


lines = [str(t)]
for _ in range(t):
    r, c, name = plan()
    lines.append(f"{r} {c} {name}")
print("\n".join(lines))
