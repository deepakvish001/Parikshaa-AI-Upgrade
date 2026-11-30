# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), negodd (every value is a negative odd number),
#        zeros (about half the values are 0), even (every value is even).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
a = []
for _ in range(n):
    v = rng.randint(lo, hi)
    if mode == "negodd":
        v = -abs(v) | 1
        if v > 0:
            v = -1
    elif mode == "zeros":
        if rng.random() < 0.5:
            v = 0
    elif mode == "even":
        v = v - (v % 2)
        if v < lo:
            v += 2
    a.append(v)
print(n)
print(" ".join(map(str, a)))
