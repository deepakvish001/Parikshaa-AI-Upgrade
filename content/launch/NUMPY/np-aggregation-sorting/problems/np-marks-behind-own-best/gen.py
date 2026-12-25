import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "big":
        s, k = rng.choice([(200, 100), (2, 10000), (10000, 2)])
    else:
        s, k = rng.randint(1, 5), rng.randint(1, 5)
        if kind == "square":
            k = s
        if kind == "onecol":
            k = 1
    print(s, k)
    hi = 100 if kind in ("big", "wide") else 4
    for i in range(s):
        print(*[rng.randint(0, hi) for _ in range(k)])
