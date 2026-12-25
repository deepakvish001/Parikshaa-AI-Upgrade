import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, kind = A[1], A[2]
if kind == "path":
    size = m + 1
elif kind == "star":
    size = 1
elif kind == "twin":
    size = 2
elif kind == "comb":
    size = (m + 1) // 2
elif kind == "long":
    size = max(1, m + 1 - rng.randint(1, max(1, m // 5)))
else:
    size = rng.randint(1, m + 1)
lines = [(i, i + 1) for i in range(size - 1)]
for v in range(size, m + 1):
    if kind == "comb":
        at = (v - size) % size
    elif kind == "broom":
        at = size - 1
    elif kind == "middle":
        at = size // 2
    else:
        at = rng.randrange(size)
    lines.append((at, v))
name = list(range(1, m + 2))
if kind != "plain":
    rng.shuffle(name)
    rng.shuffle(lines)
print(m)
for u, v in lines:
    if rng.random() < 0.5:
        u, v = v, u
    print(name[u], name[v])
