import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = {"mix": ["tea", "coffee", "sharbat"], "own": ["sharbat", "sharbat", "tea"], "two": ["tea", "coffee"]}[kind]
top = 100 if q > 300 else 6
print(q)
for _ in range(q):
    print(rng.choice(names), 0 if rng.random() < 0.2 else rng.randint(1, top))
