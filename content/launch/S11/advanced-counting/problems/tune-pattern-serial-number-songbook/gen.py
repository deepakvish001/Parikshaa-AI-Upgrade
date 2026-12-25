import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def canon(limit):
    top, out = 0, []
    for _ in range(n):
        c = rng.randint(1, min(top + 1, limit))
        top = max(top, c)
        out.append(c)
    return out
if kind == "canon":
    t = canon(n)
elif kind == "few":
    t = [rng.choice([7, 300, 4]) for _ in range(n)]
elif kind == "same":
    t = [rng.randint(1, 10**9)] * n
elif kind == "distinct":
    t = rng.sample(range(1, 10**9), n)
elif kind == "up":
    t = list(range(1, n + 1))
elif kind == "down":
    t = list(range(10**9, 10**9 - n, -1))
elif kind == "late":
    t = [5] * (n - 1) + [2]
elif kind == "shuffled":
    names = rng.sample(range(1, 10**9), n)
    t = [names[c - 1] for c in canon(n)]
elif kind == "cycle":
    t = [10**9 - (i % 17) for i in range(n)]
else:
    t = [rng.randint(1, 5) for _ in range(n)]
print(n)
print(*t)
