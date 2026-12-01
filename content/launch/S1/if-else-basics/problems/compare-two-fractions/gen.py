# Args: seed lo hi [mode]. Prints "a b c d" with every number in lo..hi.
# Modes: range (default), equal (a/b and c/d are the same fraction), near (the 2 fractions differ by
# 1 / (b * d) only, the case a double cannot see), edges (every number is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
while True:
    if mode == "edges":
        a, b, c, d = (rng.choice([lo, hi]) for _ in range(4))
    elif mode == "equal":
        p, q = rng.randint(1, min(hi, 1000)), rng.randint(1, min(hi, 1000))
        mlo, mhi = -(-lo // min(p, q)), hi // max(p, q)
        if mlo > mhi:
            continue
        m1, m2 = rng.randint(mlo, mhi), rng.randint(mlo, mhi)
        a, b, c, d = p * m1, q * m1, p * m2, q * m2
    elif mode == "near":
        b = rng.randint(lo + 2, hi)
        d = b - 1
        k = rng.randint(1, min(1000, d - lo))
        a, c = b - k, d - k
        if rng.randint(0, 1):
            a, b, c, d = c, d, a, b
    else:
        a, b, c, d = (rng.randint(lo, hi) for _ in range(4))
    if all(lo <= v <= hi for v in (a, b, c, d)):
        break
print(a, b, c, d)
