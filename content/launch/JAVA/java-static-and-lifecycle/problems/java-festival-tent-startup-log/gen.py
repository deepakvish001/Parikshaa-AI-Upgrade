import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2] if len(A) > 2 else "mix"
q = A[1]
words = ["tent", "light", "rows", "made", "shared", "lit"]
if kind == "quiet":
    words = ["rows", "made", "shared", "rows"]
if kind == "parent":
    words = ["tent", "made", "rows", "shared", "tent"]
if kind == "lights":
    words = ["light", "light", "lit", "shared"]
ops = []
for i in range(q):
    w = rng.choice(words)
    if kind == "late" and i > q // 2:
        w = rng.choice(["light", "lit"])
    elif kind == "late":
        w = rng.choice(["rows", "tent", "made", "shared"])
    ops.append("light %d" % rng.choice([1, 1000, rng.randint(1, 1000)]) if w == "light" else w)
print(q)
print("\n".join(ops))
