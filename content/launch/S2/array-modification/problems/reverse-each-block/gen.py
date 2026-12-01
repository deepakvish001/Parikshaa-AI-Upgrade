# Args: seed n k lo hi [mode]. Prints one test: "n k" and then n roll numbers in lo..hi.
# Modes: random (default), sorted (values go up, so every block shows as a falling run),
#        equal (every value the same).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if mode == "equal":
    a = [rng.randint(lo, hi)] * n
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
    if mode == "sorted":
        a.sort()
print(n, k)
print(" ".join(map(str, a)))
