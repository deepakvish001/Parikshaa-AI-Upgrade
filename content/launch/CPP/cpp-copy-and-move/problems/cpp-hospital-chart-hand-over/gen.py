import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, k, q, m = A[1], A[2], A[3], A[4]
print(k, q)
full = 0
for i in range(k):
    big = kind == "chain"
    print(m if big else rng.randint(1, m), 1000000 if kind == "max" else rng.randint(0, 50))
copies = 0
for step in range(q):
    if kind == "chain":
        t = 1
    elif kind == "self":
        t = rng.choice([1, 1, 3])
    else:
        t = rng.choice([1, 1, 2, 3, 3, 4])
    if t == 2:
        copies += 1
        if copies > 100:
            t = 3
    i = rng.randint(1, k)
    j = i if kind == "self" else rng.randint(1, k)
    if kind == "chain":
        i = full + 1
        full = (full + 1) % k
        j = full + 1
    p = rng.choice([0, m - 1, rng.randint(0, m - 1)])
    if t == 3:
        print(3, i)
    elif t == 4:
        print(4, i, p, 1000000 if kind == "max" else rng.randint(0, 50))
    else:
        print(t, i, j)
