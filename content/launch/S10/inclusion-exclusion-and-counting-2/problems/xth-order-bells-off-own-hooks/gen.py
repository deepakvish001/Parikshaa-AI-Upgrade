import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
derange = [1, 0]
for i in range(2, 22):
    derange.append((i - 1) * (derange[i - 1] + derange[i - 2]))
if kind in ("any", "first", "last", "over", "middle", "tiny"):
    n = rng.randint(1, 8)
    total = derange[n]
    x = rng.randint(1, max(total, 1))
    if kind == "first":
        x = 1
    elif kind == "last":
        x = max(total, 1)
    elif kind == "over":
        x = total + rng.randint(1, 3)
    elif kind == "tiny":
        n = rng.randint(1, 3)
        x = rng.randint(1, 4)
else:
    n = 100000 - rng.randint(0, 3)
    x = 10**18 - rng.randint(0, 10**6)
    if kind == "first":
        x = 1
    elif kind == "small":
        x = rng.randint(2, 10**6)
    elif kind == "mid":
        n = rng.randint(22, 60)
    elif kind == "full":
        n = rng.choice([18, 19, 20])
        x = derange[n] - rng.randint(0, 2)
    elif kind == "past":
        n = rng.choice([17, 18, 19, 20])
        x = derange[n] + rng.randint(1, 5)
    elif kind == "edge":
        n = rng.choice([20, 21, 22])
    elif kind == "deep":
        n = rng.randint(14, 19)
        x = rng.randint(derange[n] // 2, derange[n])
print(n, x)
