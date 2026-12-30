import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, budget, names, kind = A[0], A[1], A[2], A[3], A[4]
out = []
typical = max(1, budget // 4)
for i in range(n):
    r = rng.random()
    name = f"r{rng.randint(1, names)}"
    if r < 0.12:
        out.append("used")
    elif r < (0.5 if kind != "write" else 0.2):
        out.append(f"get {name}")
    else:
        r = rng.random()
        if r < 0.1:
            size = budget + rng.choice([1, 1, budget])
        elif r < 0.16:
            size = budget
        elif kind == "tiny":
            size = rng.randint(1, max(1, budget // 60))
        else:
            size = rng.randint(1, max(1, typical * rng.choice([1, 1, 2])))
        out.append(f"put {name} {size} v{i + 1}")
print(len(out) + 1)
print(budget)
print("\n".join(out))
