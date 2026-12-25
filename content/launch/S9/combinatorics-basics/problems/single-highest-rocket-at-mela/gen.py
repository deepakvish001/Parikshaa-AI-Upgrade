import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
V = 200000
if kind == "tiny":
    a = [rng.randint(1, 3) for _ in range(n)]
elif kind == "small":
    a = [rng.randint(1, 7) for _ in range(n)]
elif kind == "ones":
    a = [1] * n
elif kind == "same":
    a = [rng.randint(2, 5)] * n
elif kind == "lead":
    a = [rng.randint(1, 3) for _ in range(n - 1)] + [rng.randint(8, 12)]
    rng.shuffle(a)
elif kind == "two":
    a = [rng.choice([2, 5]) for _ in range(n)]
elif kind == "asc":
    a = [min(i + 1, 6) for i in range(n)]
elif kind == "top":
    a = [V] * n
elif kind == "high":
    a = [rng.randint(V - 100, V) for _ in range(n)]
elif kind == "spread":
    a = [rng.randint(1, V) for _ in range(n)]
elif kind == "onehigh":
    a = [1] * (n - 1) + [V]
    rng.shuffle(a)
elif kind == "steps":
    a = [min(V, 2 * (i + 1)) for i in range(n)]
    rng.shuffle(a)
else:
    a = [rng.randint(1, 50) for _ in range(n - 2)] + [V, V]
    rng.shuffle(a)
print(n)
print(*a)
