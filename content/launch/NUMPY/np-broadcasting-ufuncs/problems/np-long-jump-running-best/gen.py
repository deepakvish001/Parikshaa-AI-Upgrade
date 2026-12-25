import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, amax, kmax, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    if kind == "full":
        a, k = amax, kmax
    else:
        a, k = rng.randint(1, amax), rng.randint(1, kmax)
    print(a, k)
    for i in range(a):
        if kind == "ties":
            row = [rng.choice([0, 500, 501]) for _ in range(k)]
        elif kind == "fouls":
            row = [0 if rng.random() < 0.7 else rng.randint(1, 900) for _ in range(k)]
        elif kind == "rising":
            row = sorted(rng.randint(1, 900) for _ in range(k))
        elif kind == "falling":
            row = sorted((rng.randint(1, 900) for _ in range(k)), reverse=True)
        else:
            row = [rng.randint(0, 900) for _ in range(k)]
        print(*row)
