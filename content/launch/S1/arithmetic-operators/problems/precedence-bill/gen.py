# Args: seed pmax qmax [mode]. Prints a bill p q d with 1 <= p <= pmax, 1 <= q <= qmax, 0 <= d <= 100.
# Modes: range (default), edges (each of p, q, d is its smallest or largest value), max (p = pmax, q = qmax, d random).
import random
import sys

args = sys.stdin.readline().split()
seed, pmax, qmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    p, q, d = rng.choice([1, pmax]), rng.choice([1, qmax]), rng.choice([0, 100])
elif mode == "max":
    p, q, d = pmax, qmax, rng.randint(1, 99)
else:
    p, q, d = rng.randint(1, pmax), rng.randint(1, qmax), rng.randint(0, 100)
print(p, q, d)
