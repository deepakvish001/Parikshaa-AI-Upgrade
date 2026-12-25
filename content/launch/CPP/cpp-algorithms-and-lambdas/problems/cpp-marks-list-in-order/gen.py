import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for i in range(n):
    name = "".join(rng.choice("abc" if kind == "close" else "abcdefghijklmnopqrstuvwxyz") for _ in range(rng.randint(1, 3 if kind == "close" else 8)))
    m = {"equal": 50, "ends": rng.choice([0, 100]), "rising": i * 100 // n}.get(kind, rng.randint(0, 100))
    print(name, m)
