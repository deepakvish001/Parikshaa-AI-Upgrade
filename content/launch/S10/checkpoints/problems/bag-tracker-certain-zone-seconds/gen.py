import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
m = {"one": 1, "two": 2, "three": 3, "wide": 10**9, "blank": rng.choice([1, 2, 5]), "half": 10**9}.get(kind, rng.randint(2, 6) if n < 50 else rng.choice([10, 1000, 10**9]))
z = rng.randint(1, m)
if kind == "half":
    z = 10**9 // 2
path = []
step = 1
for i in range(n):
    path.append(z)
    if kind in ("climb", "tight", "half"):
        if z + step > m or z + step < 1:
            step = -step
        if m > 1:
            z += step
    else:
        z = min(m, max(1, z + rng.choice([-1, 0, 1])))
log = path[:]
if kind == "blank":
    log = [0] * n
elif kind == "ends":
    log = [0] * n
    log[0], log[-1] = path[0], path[-1]
elif kind == "tight":
    every = max(2, n // 7)
    log = [v if i % every == 0 else 0 for i, v in enumerate(path)]
elif kind == "late":
    log = [0] * n
    log[-1] = path[-1]
elif kind == "full":
    pass
else:
    keep = 0.5 if kind in ("half", "climb", "wide") else rng.choice([0.2, 0.4, 0.7])
    log = [v if rng.random() < keep else 0 for v in path]
if kind == "broken":
    log = [v if rng.random() < 0.4 else 0 for v in path]
    k = rng.randrange(n)
    log[k] = rng.randint(1, m)
print(n, m)
print(*log)
