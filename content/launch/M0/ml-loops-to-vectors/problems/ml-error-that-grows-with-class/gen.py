import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("perfect", "full", "cancel") else rng.randint(1, n)
    truth = [rng.randint(0, 1000) for _ in range(m)]
    if kind == "perfect":
        guess = truth[:]
    elif kind == "cancel":
        guess = [max(0, min(1000, y + rng.choice([-50, 50]))) for y in truth]
    elif kind == "near":
        guess = [max(0, min(1000, y + rng.randint(-30, 30))) for y in truth]
    elif kind == "whole":
        truth = [rng.randint(0, 5) * 10 for _ in range(m)]
        guess = [rng.randint(0, 5) * 10 for _ in range(m)]
    else:
        guess = [rng.randint(0, 1000) for _ in range(m)]
    out += [str(m), " ".join("%g" % (g / 10) for g in guess), " ".join("%g" % (y / 10) for y in truth)]
print("\n".join(out))
