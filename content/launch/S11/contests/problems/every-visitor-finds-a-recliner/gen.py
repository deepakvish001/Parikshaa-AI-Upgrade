import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
limit = 10**9
if kind == "tight":
    p = list(range(1, n + 1))
elif kind == "shift":
    p = list(range(limit - n + 1, limit + 1))
elif kind == "even":
    d = rng.randint(2, max(2, min(limit // n, 9)))
    a = rng.randint(1, 9)
    p = [a + i * d for i in range(n)]
elif kind == "small":
    p = sorted(rng.sample(range(1, 2 * n + 3), n))
elif kind == "jump":
    p = list(range(1, n)) + [limit]
elif kind == "late":
    p = [1] + list(range(limit - n + 2, limit + 1))
elif kind == "half":
    h = n // 2
    p = list(range(1, h + 1)) + list(range(limit - (n - h) + 1, limit + 1))
elif kind == "squares":
    p = [i * i + 1 for i in range(1, n + 1)]
elif kind == "wide":
    step = limit // n
    p = [i * step + rng.randint(1, step) for i in range(n)]
else:
    p = sorted(rng.sample(range(1, limit + 1), n))
print(n)
print(*p)
