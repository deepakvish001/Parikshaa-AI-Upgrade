import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

g, q, kind = A[1], A[2], A[3]
w = {"mix": (6, 1, 1, 2), "crowd": (20, 1, 1, 1), "onetime": (6, 0, 0, 4), "flip": (3, 3, 3, 3), "shut": (8, 0, 1, 1), "open": (5, 5, 1, 2)}[kind]
pool = "a" * w[0] + "o" * w[1] + "c" * w[2] + "l" * w[3]
print(g, q)
for _ in range(q):
    print(rng.choice(pool), rng.randint(1, g))
