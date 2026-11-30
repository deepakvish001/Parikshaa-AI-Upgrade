# Args: seed n lo hi L R [mode]. Prints one test: n values in lo..hi, then the range L R.
# Modes: random (default), ends (about 40% of the values are exactly L or R).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi, L, R = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
a = []
for _ in range(n):
    if mode == "ends" and rng.random() < 0.4:
        a.append(L if rng.random() < 0.5 else R)
    else:
        a.append(rng.randint(lo, hi))
print(n)
print(" ".join(map(str, a)))
print(L, R)
