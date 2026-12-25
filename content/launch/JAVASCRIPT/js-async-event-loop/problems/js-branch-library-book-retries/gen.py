import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = A[2]
tries = A[3]
limit = A[4]
gap = A[5]
out = [f"{q} {tries} {limit} {gap}"]
def pair():
    r = rng.random()
    weights = {"mix": [0.3, 0.3, 0.08, 0.2], "fail": [0.02, 0.5, 0.02, 0.3], "gone": [0.2, 0.3, 0.3, 0.1], "edge": [0.35, 0.3, 0.05, 0.1], "silent": [0.05, 0.1, 0.02, 0.8], "good": [0.9, 0.05, 0.02, 0.01]}[kind]
    how = rng.choices(["ok", "busy", "gone", "never"], weights)[0]
    if how == "never":
        return "never 0"
    if kind == "edge":
        d = rng.choice([limit, limit, limit + 1, max(0, limit - 1), 0])
    else:
        d = rng.randint(0, limit) if r < 0.7 else rng.randint(limit, limit * 2 + 1)
    return f"{how} {min(2000, d)}"
for _ in range(q):
    out.append(" ".join(pair() for _ in range(tries)))
print("\n".join(out))
