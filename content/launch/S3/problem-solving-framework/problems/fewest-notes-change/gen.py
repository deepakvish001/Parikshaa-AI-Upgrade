# Args: seed q mode. Prints one test: "q", then q amounts, 1 per line.
# Modes:
#   small - amounts 1..3000 (the brute DP checks these)
#   mid   - amounts 1..100000 (the brute DP still checks these)
#   big   - amounts anywhere in 1..10^18
#   huge  - amounts in 10^18 - 10^6 .. 10^18
#   tail  - k * 2000 + r with r in {1888, 1999, 2500 - 2000, 0, 6, 4}: long breakdowns
#   wide  - amounts with every number of digits from 1 to 19
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "big"
rng = random.Random(seed)
T = 10**18
out = []
for _ in range(q):
    if mode == "small":
        a = rng.randint(1, 3000)
    elif mode == "mid":
        a = rng.randint(1, 100000)
    elif mode == "huge":
        a = rng.randint(T - 10**6, T)
    elif mode == "tail":
        r = rng.choice([1888, 1999, 500, 0, 6, 4, 1500, 900])
        a = max(1, min(T, rng.randint(0, T // 2000) * 2000 + r))
    elif mode == "wide":
        k = rng.randint(1, 19)
        a = rng.randint(10 ** (k - 1), min(T, 10**k - 1))
    else:
        a = rng.randint(1, T)
    out.append(a)
print(q)
print("\n".join(map(str, out)))
