import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q = A[1]
kind = A[2] if len(A) > 2 else "mix"
print(q)
for i in range(q):
    t = rng.randint(1, 3)
    w = rng.randint(0, 30)
    if kind == "express": t = 3
    if kind == "plain": t = 1
    if kind == "two": t = 2
    if kind == "zero": w = 0
    if kind == "big": w, t = rng.randint(99999000, 100000000), rng.randint(2, 3)
    print(t, w)
