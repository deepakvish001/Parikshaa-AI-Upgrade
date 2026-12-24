import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, p, q, mode = A[1], A[2], A[3], A[4]
if mode == "wins":
    s = "W" * n
elif mode == "draws":
    s = "D" * n
else:
    s = "".join(rng.choice(mode) for _ in range(n))
print(n, p, q)
print(s)
