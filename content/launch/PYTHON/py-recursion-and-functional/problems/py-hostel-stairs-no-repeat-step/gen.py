import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
k = 1 if kind == "one" else 4 if kind in ("tall", "all") else rng.randint(2, 4)
sizes = [1, 2, 3, 4] if kind == "tall" else rng.sample(range(1, 11), k)
top = 300 if kind in ("tall", "all", "big") else 14
print(len(sizes), q)
print(*sizes)
ns = [rng.randint(0, top) for _ in range(q)]
if kind == "tall":
    ns[0] = 300
if kind == "zero":
    ns[0] = 0
print(*ns)
