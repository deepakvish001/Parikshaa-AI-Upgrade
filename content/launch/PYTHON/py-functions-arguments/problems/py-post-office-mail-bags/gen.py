import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
lines = [str(q)]
bags = 0
for _ in range(q):
    r = rng.random()
    if kind == "news": word = "new" if r < 0.85 or not bags else "put"
    elif kind == "empties": word = "empty" if r < 0.3 else ("put" if bags and r < 0.9 else "new")
    elif kind == "onebag": word = "new" if not bags else "put"
    else: word = "new" if r < 0.3 or not bags else ("empty" if r < 0.4 else "put")
    x = rng.randint(1, 1000)
    if word == "new":
        lines.append(f"new {x}"); bags += 1
    elif word == "empty":
        lines.append("empty"); bags += 1
    else:
        i = 1 if kind == "onebag" else rng.randint(1, bags)
        lines.append(f"put {i} {x}")
print("\n".join(lines))
