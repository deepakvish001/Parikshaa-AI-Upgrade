import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
if kind == "rand":
    c = rng.randint(1, 10)
    a = [rng.randint(-8, 8) for _ in range(n)]
elif kind == "up":
    c = rng.randint(1, 20)
    a = [rng.randint(0, 6) for _ in range(n)]
elif kind == "down":
    c = rng.randint(1, 20)
    a = [-rng.randint(0, 6) for _ in range(n)]
elif kind == "swing":
    c = rng.randint(1, 10)
    a = [(c + rng.randint(0, 3)) * (1 if i % 2 == 0 else -1) for i in range(n)]
elif kind == "tiny":
    c = 1
    a = [rng.choice([-1, 0, 1]) for _ in range(n)]
elif kind == "wide":
    c = big
    a = [rng.randint(-big, big) for _ in range(n)]
elif kind == "never":
    c = big
    a = [rng.randint(1, 100) if i % 2 == 0 else 0 for i in range(n)]
    a = [v if i % 2 == 0 else -a[i - 1] for i, v in enumerate(a)]
elif kind == "maxup":
    c = 1
    a = [big] * n
elif kind == "maxdown":
    c = big
    a = [-big] * n
elif kind == "spread":
    c = big
    a = [rng.randint(1, 20000) for _ in range(n // 2)]
    a += [-rng.randint(1, 20000) for _ in range(n - n // 2)]
else:
    c = big
    a = [rng.randint(1, big // 2) * rng.choice([1, 1, -1]) for _ in range(n)]
print(n, c)
print(*a)
