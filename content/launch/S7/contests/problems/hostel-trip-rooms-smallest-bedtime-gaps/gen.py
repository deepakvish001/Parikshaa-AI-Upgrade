import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
if kind == "swing":
    a = [top if (i // 2 + i) % 2 else 0 for i in range(n)]
elif kind == "far":
    a = [top if i % 2 else 0 for i in range(n)]
elif kind == "equal":
    a = [rng.randint(0, top)] * n
elif kind == "up":
    a = sorted(rng.randint(0, top) for _ in range(n))
elif kind == "groups":
    a = []
    while len(a) < n:
        v = rng.randint(0, top)
        a += [v] * rng.randint(2, 3)
    a = a[:n]
elif kind == "two":
    a = [rng.choice((0, top)) for _ in range(n)]
else:
    a = [rng.randint(0, top) for _ in range(n)]
print(n)
print(*a)
