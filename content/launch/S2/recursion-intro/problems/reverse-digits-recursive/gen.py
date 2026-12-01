# Args: seed t lo hi [mode]. Prints one test: t, then t numbers in lo..hi, one per line.
# Modes: random (default), lengths (first a random digit count, then a number of that length),
#        zeros (a random number times 10^k, so it ends with k >= 1 zeros).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def by_length():
    while True:
        d = rng.randint(1, 19)
        a, b = max(10 ** (d - 1), lo), min(10 ** d - 1, hi)
        if a <= b:
            return rng.randint(a, b)


def with_zeros():
    while True:
        k = rng.randint(1, 17)
        top = hi // 10 ** k
        if top < 1:
            continue
        v = rng.randint(1, top) * 10 ** k
        if lo <= v <= hi:
            return v


lines = [str(t)]
for _ in range(t):
    if mode == "lengths":
        v = by_length()
    elif mode == "zeros":
        v = with_zeros()
    else:
        v = rng.randint(lo, hi)
    lines.append(str(v))
print("\n".join(lines))
