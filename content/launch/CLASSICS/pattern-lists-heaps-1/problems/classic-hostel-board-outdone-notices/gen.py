import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "same":
    a = [rng.randint(1, 10**6)] * n
elif kind == "two":
    a = [rng.choice([3, 4]) for _ in range(n)]
elif kind == "up":
    a = sorted(rng.randint(1, 10**6) for _ in range(n))
elif kind == "down":
    a = sorted((rng.randint(1, 10**6) for _ in range(n)), reverse=True)
elif kind == "strictdown":
    a = [10**6 - i for i in range(n)]
elif kind == "lastbig":
    a = [rng.randint(1, 999999) for _ in range(n - 1)] + [10**6]
elif kind == "saw":
    a = [10**6 - i // 2 if i % 2 == 0 else rng.randint(1, 1000) for i in range(n)]
elif kind == "steps":
    a = [10**6 - i // 100 for i in range(n)]
elif kind == "small":
    a = [rng.randint(1, 6) for _ in range(n)]
else:
    a = [rng.randint(1, 10**6) for _ in range(n)]
print(n)
print(*a)
