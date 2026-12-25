import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
span = 3 * n
top = 1
if kind in ("small", "inside", "heavy", "ends"):
    top = 6
if kind.startswith("big"):
    span, top = 10**6, 1000
x = sorted(rng.sample(range(1, span + 1), n))
w = [rng.randint(1, top) for _ in range(n)]
f = [0] * n
if kind in ("small", "unit", "big"):
    f = [1 if rng.random() < 0.3 else 0 for _ in range(n)]
elif kind == "inside":
    f = [1 if rng.random() < 0.7 else 0 for _ in range(n)]
elif kind == "heavy":
    w = [1000 if rng.random() < 0.15 else 1 for _ in range(n)]
    f = [1 if rng.random() < 0.25 else 0 for _ in range(n)]
elif kind in ("ends", "bigends"):
    f[0] = 1
    f[-1] = rng.randint(0, 1)
elif kind == "bigall":
    f = [1] * n
elif kind == "bighalf":
    f = [1 if i < n // 2 else 0 for i in range(n)]
    f = [1 if f[i] and rng.random() < 0.9 else 0 for i in range(n)]
elif kind == "bigfar":
    w = [1000] * n
    x = sorted(rng.sample(range(1, 2 * n), n // 2) + rng.sample(range(10**6 - 2 * n, 10**6), n - n // 2))
    f[0] = 1
if not any(f):
    f[rng.randrange(n)] = 1
total = sum(w[i] * abs(x[i] - x[f.index(1)]) for i in range(n))
if kind == "bigall":
    budget = (x[-1] - x[0]) * sum(w) // rng.choice([8, 20, 100])
elif kind.startswith("big"):
    budget = total // rng.choice([2, 3, 10]) if kind != "bigfar" else total - rng.randint(1, 10**9)
elif kind == "ends":
    budget = rng.randint(total // 4, total + 1)
else:
    budget = rng.randint(0, total // 2 + 2)
if kind == "bigends":
    budget = total * rng.choice([2, 3]) // 4
print(n, max(0, min(budget, 10**14)))
print(*x)
print(*w)
print(*f)
