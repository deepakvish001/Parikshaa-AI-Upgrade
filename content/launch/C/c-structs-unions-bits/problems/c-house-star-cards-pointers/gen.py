import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for _ in range(n):
    s = rng.randint(0, 2) if kind != "rich" else 1000
    if kind == "poor":
        s = 0
    print(s, rng.choice([0, 50, 99, rng.randint(0, 99)]))
for _ in range(q):
    k = rng.randint(1, 3)
    if kind == "self":
        k = rng.choice([3, 3, 1])
    i = rng.randint(1, n)
    if k == 3:
        x = i if (kind == "self" or rng.random() < 0.2) else rng.randint(1, n)
    else:
        x = rng.randint(0, 250)
        if kind == "hundred":
            x = rng.choice([0, 1, 50, 100, 200, 101])
        if kind in ("big", "rich"):
            x = rng.randint(9000, 10000)
    print(k, i, x)
