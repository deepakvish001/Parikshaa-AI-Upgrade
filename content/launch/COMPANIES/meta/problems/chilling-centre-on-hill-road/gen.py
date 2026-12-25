import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = q > 1000
top = 10**5 if big else 20
a, b = rng.randint(1, 100), rng.randint(1, 100)
if not big:
    a, b = rng.randint(1, 5), rng.randint(1, 5)
farms = []
for i in range(q):
    x, w = rng.randint(0, top), rng.randint(1, 20)
    if kind == "few":
        x = rng.choice([0, 3, 7])
    elif kind == "same":
        x = top - 1
    elif kind == "up":
        x = i * (top // q) if q <= top else i
    elif kind == "down":
        x = (q - 1 - i) * (top // q) if q <= top else q - i
    elif kind == "heavy":
        w = 20 if i % 7 == 6 else 1
    elif kind == "swing":
        if i >= q // 2:
            x = 0 if i % 2 else top
            w = 20
        else:
            w = 1
    elif kind == "ends":
        x = rng.choice([0, top])
        w = 20
    farms.append((x, w))
if kind == "ties":
    a = b = rng.randint(1, 5)
    farms = [(rng.randint(0, top), 2) for _ in range(q)]
if kind == "ratio":
    a, b = rng.choice([(1, 100), (100, 1), (1, 1)])
if kind == "ends" and big:
    a, b = 100, 100
print(q, a, b)
for x, w in farms:
    print(x, w)
