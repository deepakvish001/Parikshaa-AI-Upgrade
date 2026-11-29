# Args: seed kmin kmax [mode]. Prints a clock time h m and a wait k in kmin..kmax.
# Modes: range (default, h and m anywhere on the clock), edges (h is 0 or 23, m is 0 or 59, k is kmin or kmax).
import random
import sys

args = sys.stdin.readline().split()
seed, kmin, kmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    h, m, k = rng.choice([0, 23]), rng.choice([0, 59]), rng.choice([kmin, kmax])
else:
    h, m, k = rng.randint(0, 23), rng.randint(0, 59), rng.randint(kmin, kmax)
print(h, m, k)
