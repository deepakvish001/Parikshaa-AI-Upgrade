import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
if kind == "same":
    v = rng.randint(1, 10**6)
    a = [v] * n
elif kind == "two":
    a = [rng.choice([5, 6]) for _ in range(n)]
elif kind == "up":
    a = list(range(1, n + 1))
elif kind == "mirror":
    h = [rng.randint(1, 9) for _ in range((n + 1) // 2)]
    a = h + h[::-1][n % 2:]
elif kind == "big":
    a = [rng.randint(999000, 10**6) for _ in range(n)]
else:
    a = [rng.randint(1, 50) for _ in range(n)]
print(*a)
