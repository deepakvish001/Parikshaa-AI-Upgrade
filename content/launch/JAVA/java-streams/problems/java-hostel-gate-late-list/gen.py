import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
names = ["asha", "ravi", "meena", "kabir", "zoya", "om"]
limit = {"neg": -20, "max": 500, "min": -500}.get(kind, rng.randint(-10, 30))
print(n, limit)
for _ in range(n):
    m = limit if kind == "equal" else rng.randint(limit - 3, limit + 3) if kind == "near" else rng.randint(-500, 500)
    if kind == "all":
        m = limit + 1
    m = max(-500, min(500, m))
    name = rng.choice(names) if kind != "long" else "".join(rng.choice("abcxyz") for _ in range(10))
    print(name, m)
