# Args: seed t lo hi [mode]. Prints one test: t digit strings with lengths in lo..hi (1..16).
# Modes:
#   rand (default): random digits.
#   code:  four random numbers 0..255 written together (so at least one code exists; lo, hi ignored).
#   low:   digits from 0, 1, 2 only (many zeros: leading-zero cases).
#   edge:  digits from 2, 5, 6 only (pieces near 255 and 256).
#   tail:  three numbers 0..255, then a bad last piece (256..999 or 0 followed by digits).
#   exact: only strings of the tightest lengths, 4 or 12 digits (a length prune that is off by one
#          loses every code); lo, hi ignored.
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)


def small_number():
    r = rng.random()
    if r < 0.2:
        return str(rng.randint(0, 9))
    if r < 0.5:
        return str(rng.randint(10, 99))
    if r < 0.8:
        return str(rng.randint(200, 255))
    return str(rng.randint(100, 255))


def make():
    if mode == "code":
        return "".join(small_number() for _ in range(4))
    if mode == "tail":
        bad = str(rng.randint(256, 999)) if rng.random() < 0.6 else "0" + str(rng.randint(0, 99))
        return "".join(small_number() for _ in range(3)) + bad
    if mode == "exact":
        if rng.random() < 0.3:
            return "".join(str(rng.randint(0, 9)) for _ in range(4))
        return "".join(str(rng.randint(100, 255)) for _ in range(4))
    n = rng.randint(lo, hi)
    pool = {"rand": "0123456789", "low": "00012", "edge": "2556"}[mode]
    return "".join(rng.choice(pool) for _ in range(n))


lines = [str(t)]
for _ in range(t):
    s = make()
    assert 1 <= len(s) <= 16
    lines.append(s)
print("\n".join(lines))
