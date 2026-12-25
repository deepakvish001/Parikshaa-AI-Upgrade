import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for _ in range(n):
    name = "".join(rng.choice("abcde") for _ in range(rng.randint(1, 10)))
    jersey = rng.choice([-1000, -1, 0, 1, 99, 100, 1000, rng.randint(-5, 105)])
    if kind == "new" or (kind == "mix" and rng.randint(1, 2) == 1):
        print(1, name, jersey)
    else:
        m = 0 if kind == "zero" else rng.randint(0, 2) if kind == "mix" else rng.randint(0, 1000)
        print(2, name, jersey, m, rng.randint(0, 100000 if kind == "big" else 20))
for _ in range(q):
    print(1 if kind == "zero" else rng.randint(1, n), 300 if kind == "big" else rng.randint(0, 6))
