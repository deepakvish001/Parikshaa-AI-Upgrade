# Args: seed n lo hi pct [mode]. Prints one test: "n x" and then n values.
# x is a random value in lo..hi. Modes: random (default: each box is x with chance pct %),
#        runs (x comes in runs of 2 to 4 boxes, about pct % of the boxes), none (x never appears),
#        all (every box is x).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi, pct = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
x = rng.randint(lo, hi)


def other():
    if lo == hi:
        return x
    while True:
        v = rng.randint(lo, hi)
        if v != x:
            return v


a = []
if mode == "all":
    a = [x] * n
elif mode == "none":
    a = [other() for _ in range(n)]
elif mode == "runs":
    while len(a) < n:
        if rng.randint(1, 100) <= pct:
            a.extend([x] * rng.randint(2, 4))
        else:
            a.append(other())
    a = a[:n]
else:
    a = [x if rng.randint(1, 100) <= pct else other() for _ in range(n)]
print(n, x)
print(" ".join(map(str, a)))
