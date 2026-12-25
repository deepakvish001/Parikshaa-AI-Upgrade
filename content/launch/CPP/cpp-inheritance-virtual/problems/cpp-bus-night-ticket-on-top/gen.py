import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
base = {"zero": 0, "max": 100}.get(kind, rng.randint(0, 100))
rate = 20 if kind == "max" else rng.randint(1, 20)
extra = {"zero": 0, "max": 100}.get(kind, rng.randint(1, 100))
print(base, rate, extra, q)
for _ in range(q):
    k = {"lug": 3, "night": 2, "still": 3}.get(kind, rng.randint(1, 3))
    km = {"still": 0, "max": 500}.get(kind, rng.randint(0, 3) if kind == "short" else rng.randint(0, 500))
    row = [k, km]
    if k == 3:
        row.append(10 if kind == "max" else rng.randint(0, 10))
    print(*row)
