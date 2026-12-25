import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, t, kind = A[1], A[2], A[3]
names = ["asha", "ravi", "meena", "kabir", "tara", "om", "jiya", "neel"]
print(n, t)
for i in range(n):
    b = rng.randint(0, 6)
    if kind == "none":
        b = 0
    if kind == "full":
        b = 6
    if kind == "same":
        b = 2
    if kind == "rising":
        b = i % 7
    if kind == "few":
        b = rng.randint(0, 2)
    name = rng.choice(names) if kind != "one-name" else "asha"
    print(name, b)
