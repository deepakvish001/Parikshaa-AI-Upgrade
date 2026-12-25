# Args: seed n maxc mode. Prints one test: n houses "x y" with |x|, |y| <= maxc.
# Modes:
#   random  any houses
#   twin    half the houses in one corner, half in the far corner (huge count, past 2^31)
#   line    all houses on one row (y is the same)
#   dup     many houses at the same few points
#   odd     like random, but n is made odd (one best point)
#   skew    most houses near one corner, a few near the far one (the average is far from best)
#   sorted  houses given in order of x and of y (a first-element pivot is slow here)
#   flat    every house has the same x, y takes two values (a two-way split is slow here)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxc = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "odd" and n % 2 == 0:
    n -= 1
pts = []
spots = [(rng.randint(-maxc, maxc), rng.randint(-maxc, maxc)) for _ in range(3)]
for i in range(n):
    if mode == "twin":
        if i % 2 == 0:
            pts.append((rng.randint(-maxc, -maxc + maxc // 100), rng.randint(-maxc, -maxc + maxc // 100)))
        else:
            pts.append((rng.randint(maxc - maxc // 100, maxc), rng.randint(maxc - maxc // 100, maxc)))
    elif mode == "skew":
        if i % 5 == 0:
            pts.append((rng.randint(maxc // 2, maxc), rng.randint(maxc // 2, maxc)))
        else:
            pts.append((rng.randint(-maxc, -maxc // 2), rng.randint(-maxc, -maxc // 2)))
    elif mode == "sorted":
        pts.append((-maxc + i * (2 * maxc // n), -maxc + i * (2 * maxc // n)))
    elif mode == "flat":
        pts.append((5, -maxc if i % 3 else maxc))
    elif mode == "line":
        pts.append((rng.randint(-maxc, maxc), 7 if maxc >= 7 else 0))
    elif mode == "dup":
        pts.append(rng.choice(spots))
    else:
        pts.append((rng.randint(-maxc, maxc), rng.randint(-maxc, maxc)))
if mode != "sorted":
    rng.shuffle(pts)
print(n)
print("\n".join(f"{x} {y}" for x, y in pts))
