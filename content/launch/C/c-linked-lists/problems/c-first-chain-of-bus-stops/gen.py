import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for i in range(q):
    r = 1 if kind == "one" else 2 if kind == "two" else (i % 2) + 1 if kind == "turns" else rng.randint(1, 2)
    c = rng.choice([-10**9, 10**9]) if kind == "big" else 7 if kind == "same" else rng.randint(-20, 20)
    print(r, c)
