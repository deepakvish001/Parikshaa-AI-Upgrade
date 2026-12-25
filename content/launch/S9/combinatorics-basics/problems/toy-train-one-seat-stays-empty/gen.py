import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

s, c, kind = A[1], A[2], A[3]
if kind == "rand":
    s = rng.randint(1, s)
    c = rng.randint(0, min(c, s))
    x = rng.randint(1, s)
elif kind == "tight":
    s = rng.randint(2, s)
    c = s - 1
    x = rng.randint(1, s)
elif kind == "ends":
    s = rng.randint(1, s)
    c = rng.randint(0, min(c, s - 1))
    x = rng.choice([1, s])
elif kind == "single":
    x = 500000000
elif kind == "mid":
    x = (s + 1) // 2
elif kind == "large":
    c = rng.randint(c // 2, c)
    s = rng.randint(c + 1, s)
    x = rng.randint(1, s)
elif kind == "first":
    x = 1
elif kind == "lastseat":
    x = s
elif kind == "nearfront":
    x = c // 3
elif kind == "nearback":
    x = s - c // 3
else:
    x = rng.randint(c // 4, c - c // 4)
print(s, c, x)
