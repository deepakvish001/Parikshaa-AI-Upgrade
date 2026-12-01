# Args: seed t lo hi [mode]. Prints one test: t house numbers in lo..hi.
# Modes: random (default), proud (proud numbers in range, some mixed with random ones),
#        near (a proud number plus or minus 1 to 3), zeros (numbers with zero digits inside),
#        mixed (a mix of all of them).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
PROUD = [1, 2, 3, 4, 5, 6, 7, 8, 9, 153, 370, 371, 407, 1634, 8208, 9474, 54748, 92727, 93084,
         548834, 1741725, 4210818, 9800817, 9926315, 24678050, 24678051, 88593477,
         146511208, 472335975, 534494836, 912985153]
inside = [p for p in PROUD if lo <= p <= hi]


def one(kind):
    if kind == "proud" and inside and rng.random() < 0.8:
        return rng.choice(inside)
    if kind == "near" and inside:
        v = rng.choice(inside) + rng.choice([-3, -2, -1, 1, 2, 3])
        return max(lo, min(hi, v))
    if kind == "zeros":
        length = rng.randint(len(str(lo)), len(str(hi)))
        digits = [str(rng.randint(1, 9))] + [rng.choice("0000123456789") for _ in range(length - 1)]
        return max(lo, min(hi, int("".join(digits))))
    return rng.randint(lo, hi)


lines = [str(t)]
for _ in range(t):
    kind = rng.choice(["random", "proud", "near", "zeros"]) if mode == "mixed" else mode
    lines.append(str(one(kind)))
print("\n".join(lines))
