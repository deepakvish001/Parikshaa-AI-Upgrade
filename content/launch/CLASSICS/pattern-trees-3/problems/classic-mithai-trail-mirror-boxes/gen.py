import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
up = [0] * (n + 1)
for v in range(2, n + 1):
    if kind == "path":
        up[v] = v - 1
    elif kind == "star":
        up[v] = 1
    elif kind in ("broom", "broomzero"):
        up[v] = v - 1 if v <= n // 2 else n // 2
    elif kind == "comb":
        up[v] = v - 1 if v <= n // 2 else rng.randint(n // 4 + 1, n // 2)
    elif kind == "binary":
        up[v] = v // 2
    elif kind == "deep":
        up[v] = v - 1 if rng.random() < 0.7 else rng.randint(max(1, v - 6), v - 1)
    else:
        up[v] = rng.randint(1, v - 1)
digit = [0] * (n + 1)
for v in range(1, n + 1):
    if kind == "broomzero":
        digit[v] = 0 if v <= n // 2 else rng.randrange(3)
    elif kind in ("broom", "comb"):
        digit[v] = 7 if v <= n // 2 else rng.choice([7, 7, 3])
    elif kind == "star":
        digit[v] = 5 if v == 1 else rng.choice([5, 0, 9])
    elif kind in ("binary", "path"):
        digit[v] = rng.choice([0, 1])
    elif kind == "any":
        digit[v] = rng.randrange(10)
    else:
        digit[v] = rng.choice([0, 1, 2])
name = [0, 1] + rng.sample(range(2, n + 1), n - 1)
d = [0] * (n + 1)
p = [0] * (n + 1)
for v in range(1, n + 1):
    d[name[v]] = digit[v]
    if v > 1:
        p[name[v]] = name[up[v]]
print(n)
print(*d[1:])
if n > 1:
    print(*p[2:])
