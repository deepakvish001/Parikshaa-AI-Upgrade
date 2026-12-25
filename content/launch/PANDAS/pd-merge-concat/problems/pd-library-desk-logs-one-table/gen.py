import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, k, mr, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    desks = k if kind == "big" else rng.randint(1, k)
    sizes = []
    for i in range(desks):
        r = mr if kind == "big" else rng.randint(0, mr)
        if kind == "gaps" and i % 2 == 0:
            r = 0
        sizes.append(r)
    if sum(sizes) == 0:
        sizes[-1] = 1
    total = sum(sizes)
    q = min(50, total if kind != "big" else 50)
    print(desks, q)
    for r in sizes:
        print(r)
        for _ in range(r):
            print(rng.randint(1, 3 if kind == "repeat" else 1000000), rng.randint(1, 3 if kind == "repeat" else 1000000))
    print(*[rng.randrange(total) for _ in range(q)])
