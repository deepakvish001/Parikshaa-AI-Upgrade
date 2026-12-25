import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, cap, q, kind = A[0], A[1], A[2], A[3]
rows = [f"{cap} {q}"]
for _ in range(q):
    if kind == "ones":
        n = 1
    elif kind == "long":
        n = 20
    elif kind == "near":
        n = max(1, min(20, cap + rng.randint(-2, 1)))
    else:
        n = rng.randint(1, 6)
    rows.append("".join(rng.choice("abcde") for _ in range(n)))
print("\n".join(rows))
