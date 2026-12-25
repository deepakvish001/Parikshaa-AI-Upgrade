import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, d, c, k, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "small":
    a = [rng.randint(0, 5) for _ in range(n)]
elif kind == "high":
    a = [10**6 - rng.randint(0, 50) for _ in range(n)]
elif kind == "stars":
    a = [rng.randint(0, 50) for _ in range(n)]
    for _ in range(max(2, n // 5000)):
        a[rng.randrange(n)] = 10**6
elif kind == "rise":
    a = [min(10**6, i * 7) for i in range(n)]
elif kind == "zero":
    a = [0] * n
else:
    a = [rng.randint(0, 10**6) for _ in range(n)]
d = max(1, min(d, n - 1))
links = sum(min(d, n - 1 - i) for i in range(n))
k = max(1, min(k, links, 50000))
print(n, d, c, k)
print(*a)
