import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q = A[1]
kind = A[2] if len(A) > 2 else "mix"
print(q)
for i in range(q):
    k = rng.randint(1, 4)
    r = rng.randint(0, 6)
    t = rng.randint(1, 9)
    if kind == "power": k = rng.randint(3, 4)
    if kind == "four": k, r = rng.randint(3, 4), rng.randint(3, 5)
    if kind == "big": r, t = rng.randint(4, 6), rng.randint(999999000, 1000000000)
    if kind == "plain": k = rng.randint(1, 2)
    if kind == "single": k = rng.choice([1, 3])
    print(k, r, t)
