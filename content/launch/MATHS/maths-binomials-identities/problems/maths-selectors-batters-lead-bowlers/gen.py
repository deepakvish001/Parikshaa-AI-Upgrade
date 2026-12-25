import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, top, kind = A[1], A[2], A[3]
print(q)
for t in range(q):
    a = rng.randint(0, top)
    b = rng.randint(0, top)
    d = rng.randint(-b, a)
    if kind == "zero":
        d = 0
    elif kind == "out":
        d = rng.choice([a + 1, -b - 1])
    elif kind == "ends":
        d = rng.choice([a, -b, a - 1, 1 - b])
    elif kind == "nobat":
        a, d = 0, -rng.randint(0, b)
    elif kind == "nobowl":
        b, d = 0, rng.randint(0, a)
    elif kind == "big":
        a, b = top, top - rng.randint(0, 3)
        d = rng.randint(-20, 20)
    d = max(-200000, min(200000, d))
    print(a, b, d)
