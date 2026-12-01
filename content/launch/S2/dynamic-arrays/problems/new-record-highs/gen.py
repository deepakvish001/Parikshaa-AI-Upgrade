# Args: seed n lo hi [mode]. Prints one test: n, then n daily points in lo..hi.
# Modes: random (default), ties (few different values, so many equal scores), negative (all below 0),
#        up (sorted from small to big, ties kept), zigzag (a rising trend with dips and repeats).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "ties":
    pool = [rng.randint(lo, hi) for _ in range(4)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "negative":
    a = [rng.randint(lo, min(hi, -1)) for _ in range(n)]
elif mode == "up":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
elif mode == "zigzag":
    span = hi - lo
    a = []
    for i in range(n):
        base = lo + span * i // max(n, 1)
        x = base + rng.randint(-span // 10, span // 20)
        a.append(min(hi, max(lo, x)))
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
