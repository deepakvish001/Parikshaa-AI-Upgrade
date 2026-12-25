import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, q, kind = A[1], A[2], A[3], A[4]
print(r, c, q)
for _ in range(q):
    k = rng.choice({"mix": [1, 1, 1, 2, 3, 4], "swap": [1, 1, 2, 2, 2, 4], "clear": [1, 1, 3, 3, 4], "ask": [1, 4, 4]}[kind])
    i = rng.randrange(r)
    if k == 1:
        j = c - 1 if rng.random() < 0.25 else rng.randrange(c)
        print(1, i, j, rng.choice([0, 1000000, rng.randint(1, 9), rng.randint(1, 1000000)]))
    elif k == 2:
        print(2, i, rng.randrange(r))
    else:
        print(k, i)
