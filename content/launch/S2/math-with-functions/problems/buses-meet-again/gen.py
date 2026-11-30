# Args: seed t lo hi [mode]. Prints one test: t lines "a b" with lo <= a, b <= hi.
# Modes: random (default), coprime (gcd is 1), common (a and b share a big factor),
#        equal (a = b), multiple (one side divides the other), near (b = a - 1 or a + 1).
import math
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    if mode == "coprime":
        a = rng.randint(lo, hi)
        b = rng.randint(lo, hi)
        while math.gcd(a, b) != 1:
            b = rng.randint(lo, hi)
    elif mode == "common":
        g = rng.randint(max(1, lo // 1000), max(1, hi // 50))
        x = rng.randint(max(1, -(-lo // g)), max(1, hi // g))
        y = rng.randint(max(1, -(-lo // g)), max(1, hi // g))
        a, b = g * x, g * y
    elif mode == "equal":
        a = b = rng.randint(lo, hi)
    elif mode == "multiple":
        a = rng.randint(lo, max(lo, hi // 2))
        b = a * rng.randint(1, max(1, hi // a))
        if rng.random() < 0.5:
            a, b = b, a
    elif mode == "near":
        a = rng.randint(lo + 1, hi)
        b = a - 1
        if rng.random() < 0.5:
            a, b = b, a
    else:
        a = rng.randint(lo, hi)
        b = rng.randint(lo, hi)
    lines.append(f"{a} {b}")
print("\n".join(lines))
