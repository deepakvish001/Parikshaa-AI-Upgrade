# Args: seed t n mode. Prints one test with t cases.
# Each case is a G/B string: some G batches, then only B batches. The cut c is the number of G batches (0..len).
# Modes: random (lengths 1..n, any cut), fixed (every length is n, any cut), allg (no B: answer -1), allb (all B:
# answer 1), lastb (only the last batch is B), firstb (only the first batch is G), edges (the cut is 0, 1, len - 1 or
# len), late (the cut is in the last tenth).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

print(t)
for _ in range(t):
    m = n if mode != "random" else rng.randint(1, n)
    if mode == "allg":
        c = m
    elif mode == "allb":
        c = 0
    elif mode == "lastb":
        c = m - 1
    elif mode == "firstb":
        c = min(1, m)
    elif mode == "edges":
        c = rng.choice([0, min(1, m), max(0, m - 1), m])
    elif mode == "late":
        c = rng.randint(m - m // 10 - 1, m) if m > 1 else rng.randint(0, 1)
        c = max(0, c)
    else:
        c = rng.randint(0, m)
    print(m)
    print("G" * c + "B" * (m - c))
