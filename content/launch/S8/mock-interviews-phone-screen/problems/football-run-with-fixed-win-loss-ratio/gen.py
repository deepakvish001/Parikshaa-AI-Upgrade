"""Args: seed n p q mode
mode: wins (all W), draws (all D), whole (the full string is in ratio p : q),
      front (the longest balanced spell starts at match 1),
      any other text (random letters taken from it).
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, p, q, mode = A[1], A[2], A[3], A[4]
if mode == "wins":
    s = "W" * n
elif mode == "draws":
    s = "D" * n
elif mode in ("whole", "front"):
    k = (n if mode == "whole" else n // 2) // (p + q)
    if mode == "whole":
        block = list("W" * (k * p) + "L" * (k * q) + "D" * (n - k * (p + q)))
        rng.shuffle(block)
        s = "".join(block)
    else:
        # only the opening spell reaches this length, so it must be counted from match 1
        s = "L" * (k * q) + "W" * (n - k * q)
else:
    s = "".join(rng.choice(mode) for _ in range(n))
print(n, p, q)
print(s)
