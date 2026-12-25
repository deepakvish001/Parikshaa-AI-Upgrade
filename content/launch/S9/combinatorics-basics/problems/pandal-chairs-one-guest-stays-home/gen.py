import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "tiny":
    a = [rng.randint(1, 4) for _ in range(n)]
elif kind == "small":
    a = [rng.randint(1, 8) for _ in range(n)]
elif kind == "tight":
    a = list(range(1, n + 1))
    rng.shuffle(a)
elif kind == "oneover":
    a = [max(1, i) for i in range(n)]
    rng.shuffle(a)
elif kind == "same":
    a = [rng.choice([n - 1, n, n + 1, 8]) or 1] * n
elif kind == "huge":
    a = [rng.randint(10**9 - 1000, 10**9) for _ in range(n)]
elif kind == "desc":
    a = sorted((rng.randint(1, 10**9) for _ in range(n)), reverse=True)
elif kind == "stuck":
    a = [1, 1, 1] + [7] * (n - 3)
    rng.shuffle(a)
elif kind == "nearly":
    a = list(range(1, n + 1))
    a[n // 2] = 1
    rng.shuffle(a)
else:
    a = [rng.randint(1, 10**9) for _ in range(n)]
print(n)
print(*a)
