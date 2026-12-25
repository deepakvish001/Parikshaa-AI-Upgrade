import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind == "random":
    s = "".join(rng.choice("LR") for _ in range(n))
elif kind == "one":
    s = "L" * n
elif kind == "other":
    s = "R" * n
elif kind == "alt":
    s = "".join("LR"[i % 2] for i in range(n))
elif kind == "altr":
    s = "".join("RL"[i % 2] for i in range(n))
elif kind == "nest":
    half = "".join(rng.choice("LR") for _ in range(n // 2))
    s = (half + half[::-1] + "L")[:n]
elif kind == "blocks":
    parts = []
    size = 0
    while size < n:
        piece = rng.choice(["LR" * m, "RL" * m, "LL", "RR", "L", "R"])
        parts.append(piece)
        size += len(piece)
    s = "".join(parts)[:n]
else:
    s = []
    while len(s) < n:
        s += rng.choice(["LR", "LR", "LR", "LR", "L", "R"])
    s = "".join(s[:n])
print(n, m)
print(s)
