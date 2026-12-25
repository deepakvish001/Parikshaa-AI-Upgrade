import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
k, r, top = rng.randint(1, 8), rng.randint(1, 8), 20
if kind == "pair":
    k, r = 2, rng.randint(60, 150)
if kind == "full":
    k, r = 8, rng.randint(40, 80)
if kind == "many":
    k, r = rng.randint(3, 8), rng.randint(60, 150)
if kind == "solo":
    k, r = 1, rng.randint(1, 150)
if kind == "heavy":
    k, r, top = 8, 100, 1000000000
if kind == "few":
    k, r = rng.randint(3, 8), rng.randint(2, 5)
print(k, r)
print(*[top if kind == "heavy" else rng.randint(0, top) for _ in range(k)])
