import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, pool, kind = A[1], A[2], A[3], A[4]
names = ["item" + chr(97 + i // 26) + chr(97 + i % 26) for i in range(pool)]
print(k, q)
for i in range(q - 1):
    x = rng.random()
    share = {"sales": (0.85, 0.9), "complaints": (0.45, 0.85), "prints": (0.4, 0.5)}.get(kind, (0.6, 0.8))
    if x < share[0]:
        print("S", rng.choice(names))
    elif x < share[1]:
        print("C", rng.choice(names))
    else:
        print("P")
print("P")
