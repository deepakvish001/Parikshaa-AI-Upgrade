# Args: seed n hi pct [mode]. Prints one test: n stock counts; each is 0 with chance pct%,
# otherwise a number in 1..hi.
# Modes: random (default), nozero (no 0 at all), allzero (every count 0),
#        zerofront (all the zeros come first), zeroback (all the zeros are already at the end).
import random
import sys

args = sys.stdin.readline().split()
seed, n, hi, pct = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "nozero":
    a = [rng.randint(1, hi) for _ in range(n)]
elif mode == "allzero":
    a = [0] * n
else:
    a = [0 if rng.randint(1, 100) <= pct else rng.randint(1, hi) for _ in range(n)]
    if mode == "zerofront":
        a = [v for v in a if v == 0] + [v for v in a if v != 0]
    elif mode == "zeroback":
        a = [v for v in a if v != 0] + [v for v in a if v == 0]
print(n)
print(" ".join(map(str, a)))
