import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

h, r, kind = A[1], A[2], A[3]
names = ["asha", "ravi", "meena", "kabir", "tara", "om", "jiya", "neel"]
houses = ["red", "blue", "green", "gold"]
print(h, r)
for j in range(h):
    k = rng.randint(1, 8)
    if kind == "single":
        k = 1
    if kind in ("deep", "nowait"):
        k = 8
    if kind == "pair":
        k = 2
    parts = [rng.choice(houses), str(k)]
    for i in range(k):
        w = rng.randint(0, 5)
        if kind in ("nowait",):
            w = 0
        if kind in ("small", "pair"):
            w = rng.randint(0, 1)
        if kind == "last-slow":
            w = 5 if i == k - 1 else 0
        if kind == "first-slow":
            w = 5 if i == 0 else 0
        parts += [rng.choice(names), str(w)]
    print(" ".join(parts))
