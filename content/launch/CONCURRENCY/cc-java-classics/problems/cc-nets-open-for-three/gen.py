import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
p = {"mix": 66, "bats": 90, "bowls": 25}.get(kind, 66)
if kind == "batsfirst":
    s = ["B"] * (2 * q // 3) + ["W"] * (q - 2 * q // 3)
elif kind == "bowlsfirst":
    s = ["W"] * (q // 3) + ["B"] * (q - q // 3)
else:
    s = ["B" if rng.randint(1, 100) <= p else "W" for _ in range(q)]
print(q)
print(*s)
