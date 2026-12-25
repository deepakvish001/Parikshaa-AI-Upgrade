import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
top = A[2]
if kind == "tiny":
    n, h = rng.randint(1, top), rng.randint(1, 5)
    s, e = rng.randint(0, h), rng.randint(0, h)
    if rng.random() < 0.7 and (n + s + e) % 2:
        n += 1
elif kind == "ends":
    h = rng.randint(1, 6)
    s, e = rng.choice([0, h]), rng.choice([0, h])
    n = rng.randint(1, top)
    if (n + s + e) % 2:
        n += 1
elif kind == "narrow":
    n, h = 10**6 - rng.randint(0, 3) * 2, rng.randint(1, 4)
    s, e = rng.randint(0, h), rng.randint(0, h)
    if (n + s + e) % 2:
        n -= 1
elif kind == "mid":
    n, h = 10**6, top
    s, e = h // 2, h // 2
elif kind == "far":
    h = top
    s, e = rng.randint(0, h), rng.randint(0, h)
    n = 10**6 - (s + e) % 2
else:
    h = top
    s, e = 0, h
    n = 10**6 - (10**6 - h) % 2
print(n, h, s, e)
