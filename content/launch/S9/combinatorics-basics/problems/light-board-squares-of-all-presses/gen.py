import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
FULL = (1 << 30) - 1
if kind == "tiny":
    x = [rng.randint(0, 3) for _ in range(n)]
elif kind == "small":
    x = [rng.randint(0, 15) for _ in range(n)]
elif kind == "zero":
    x = [0] * n
elif kind == "same":
    x = [rng.randint(1, FULL)] * n
elif kind == "high":
    x = [rng.choice([1 << 29, 1 << 28, (1 << 29) | (1 << 28), 0]) for _ in range(n)]
elif kind == "full":
    x = [FULL] * n
elif kind == "tied":
    x = [sum(m for m in (3, 12, 48) if rng.random() < 0.5) for _ in range(n)]
elif kind == "nested":
    x = [rng.choice([1, 3, 7, 0]) for _ in range(n)]
elif kind == "single":
    x = [1 << rng.randrange(30) for _ in range(n)]
elif kind == "large":
    x = [rng.randint(0, FULL) for _ in range(n)]
elif kind == "lastbreaks":
    x = [FULL] * (n - 1) + [rng.randint(1, FULL - 1)]
elif kind == "firstbreaks":
    x = [rng.randint(1, FULL - 1)] + [FULL] * (n - 1)
elif kind == "pairs":
    x = [sum(3 << (2 * k) for k in range(15) if rng.random() < 0.5) for _ in range(n)]
else:
    x = [FULL ^ (1 << rng.randrange(30)) for _ in range(n)]
print(n)
print(*x)
