# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default: each value in lo..hi), same (every value is hi),
#        alt (values alternate hi, lo, hi, lo, ... so the total swings up and down).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    a = [hi] * n
elif mode == "alt":
    a = [hi if i % 2 == 0 else lo for i in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
