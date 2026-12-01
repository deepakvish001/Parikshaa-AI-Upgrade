# Args: seed q maxv mode. Prints one test: "q", then q lines with 1 number x each, |x| <= maxv <= 10^18.
# Size: a value with its sign and newline takes at most 21 bytes, so q = 4 * 10^4 is at most 840 KB.
# Modes:
#   random - x uniform in -maxv..maxv (almost never a cube)
#   cubes  - x = r^3 or -(r^3) for a random r with r^3 <= maxv
#   near   - x = r^3 - 1, r^3 or r^3 + 1, with a random sign: a cube and its 2 neighbours
#   big    - cubes and near-cubes with r in 9 * 10^5 .. 10^6, the top of the range
#   small  - x in -1000..1000, so 0, 1, -1, 8, -8, ... show up often
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def icbrt(s):
    r = int(round(s ** (1.0 / 3)))
    while r ** 3 > s:
        r -= 1
    while (r + 1) ** 3 <= s:
        r += 1
    return r


rmax = icbrt(maxv)


def clip(v):
    return max(-maxv, min(maxv, v))


def one():
    sign = rng.choice([-1, 1])
    if mode == "cubes":
        return sign * rng.randint(0, rmax) ** 3
    if mode == "near":
        r = rng.randint(1, rmax)
        return clip(sign * (r ** 3 + rng.choice([-1, 0, 1])))
    if mode == "big":
        r = rng.randint(min(900000, rmax), rmax)
        return clip(sign * (r ** 3 + rng.choice([-1, 0, 0, 1])))
    if mode == "small":
        return rng.randint(-min(1000, maxv), min(1000, maxv))
    return rng.randint(-maxv, maxv)


xs = [one() for _ in range(q)]
print(q)
print("\n".join(map(str, xs)))
