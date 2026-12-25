import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
if kind == "small":
    a = [rng.randint(1, 9) for _ in range(n)]
elif kind == "equal":
    a = [rng.randint(1, 9)] * n
elif kind == "two":
    a = [rng.choice([3, 5]) for _ in range(n)]
elif kind == "huge":
    a = [rng.randint(1, 100) for _ in range(n)]
    a[rng.randrange(n)] = 1000
elif kind == "mid":
    a = [rng.randint(20, 60) for _ in range(n)]
elif kind == "large":
    a = [rng.randint(1, 10**6) for _ in range(n)]
elif kind == "top":
    a = [rng.randint(10**6 - 1000, 10**6) for _ in range(n)]
print(n, k)
print(*a)
