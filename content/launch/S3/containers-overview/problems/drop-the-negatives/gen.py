# Args: seed n mode. Prints one test.
# Modes: random (-10^6..10^6), allneg (every number below 0), nonneg (no number below 0),
# runs (long runs of negatives next to each other), small (only -1, 0 and 1), alternate (negative, positive, ...).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**6
a = []
if mode == "runs":
    while len(a) < n:
        neg = rng.random() < 0.5
        for _ in range(rng.randint(1, 30)):
            a.append(rng.randint(-M, -1) if neg else rng.randint(0, M))
    a = a[:n]
else:
    for i in range(n):
        if mode == "allneg":
            a.append(rng.randint(-M, -1))
        elif mode == "nonneg":
            a.append(rng.randint(0, M))
        elif mode == "small":
            a.append(rng.randint(-1, 1))
        elif mode == "alternate":
            a.append(rng.randint(-M, -1) if i % 2 == 0 else rng.randint(0, M))
        else:
            a.append(rng.randint(-M, M))
print(n)
print(" ".join(map(str, a)))
