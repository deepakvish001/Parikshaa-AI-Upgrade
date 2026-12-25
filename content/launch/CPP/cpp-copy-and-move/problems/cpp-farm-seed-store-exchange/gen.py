import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, k, q, m = A[1], A[2], A[3], A[4]
print(k, q)
for i in range(k):
    big = kind == "swaps"
    print(m if big else rng.randint(1, m), 1000000 if kind == "max" else rng.randint(0, 50))
heavy = 0
for _ in range(q):
    if kind == "swaps":
        t = 2
    elif kind == "read":
        t = rng.choice([3, 5, 2])
    else:
        t = rng.choice([1, 2, 3, 4, 5])
    if t in (1, 4):
        heavy += 1
        if heavy > 300:
            t = 2
    i = rng.randint(1, k)
    j = i if kind == "self" else rng.randint(1, k)
    p = rng.choice([0, m - 1, rng.randint(0, m - 1)])
    if t == 3:
        print(3, i, p, 1000000 if kind == "max" else rng.randint(0, 50))
    elif t == 5:
        print(5, i, p)
    else:
        print(t, i, j)
