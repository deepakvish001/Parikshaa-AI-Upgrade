import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, big = A[1], A[2], A[3]
if kind == "random":
    x = [rng.randint(-big, big) for _ in range(n)]
elif kind == "late":
    x = [-rng.randint(1, big) for _ in range(n)]
    for _ in range(max(1, n // 4)):
        x[rng.randrange(n // 2, n)] = rng.randint(1, big)
elif kind == "rich":
    x = [rng.randint(1, big) for _ in range(n)]
    for i in range(n - n // 5, n):
        x[i] = -rng.randint(1, big)
elif kind == "huge":
    x = [big] * (n // 2) + [-big] * (n - n // 2)
elif kind == "owe":
    x = [-big] * (n - 1) + [big]
elif kind == "trap":
    x = [-rng.randint(1, max(1, big // 100)) for _ in range(n)]
    x[n // 3] = big // 2
    x[-1] = big
else:
    x = [rng.choice([-big, 0, big]) for _ in range(n)]
print(n)
print(*x)
