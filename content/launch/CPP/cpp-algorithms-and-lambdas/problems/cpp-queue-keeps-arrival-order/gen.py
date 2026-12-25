import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for i in range(n):
    name = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(rng.randint(1, 6)))
    g = {"one": 3, "two": rng.choice([1, 2]), "falling": 5 - i * 5 // n, "rising": 1 + i * 5 // n}.get(kind, rng.randint(1, 5))
    print(name, g)
