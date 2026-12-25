import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], A[2]
n = size if kind in ("fall", "rise", "flat", "saw", "nest", "big", "deep") else rng.randint(1, size)
top = 100000
if n <= 50:
    top = rng.choice([3, 10, 100])
if kind == "fall":
    h = [10**6 - i for i in range(n)]
elif kind == "rise":
    h = list(range(1, n + 1))
elif kind == "flat":
    h = [7] * n
elif kind == "saw":
    k = rng.randint(2, 50)
    h = [1000 - i % k for i in range(n)]
elif kind == "nest":
    h = [10**6 - i if i < n // 2 else rng.randint(1, 10**6 - n) for i in range(n)]
    for i in range(n // 2, n, max(1, n // 20)):
        h[i] = 10**6 - n // 2 + n // 4 - i // 8
elif kind == "deep":
    h = [10**6 - i for i in range(n)]
    for i in range(n // 3, n, 1000):
        h[i] = 10**6 - rng.randint(0, n // 4)
elif kind == "small":
    h = [rng.randint(1, 4) for _ in range(n)]
else:
    h = [rng.randint(1, 10**6) for _ in range(n)]
s = [rng.randint(1, top) for _ in range(n)]
t = [rng.randint(1, top) for _ in range(n)]
if kind in ("big", "rise"):
    s = [rng.randint(90000, 100000) for _ in range(n)]
    t = [rng.randint(90000, 100000) for _ in range(n)]
if kind in ("fall", "deep"):
    s = [rng.randint(1, 100000) for _ in range(n)]
    s = [max(1, 100000 - i) if rng.random() < 0.7 else x for i, x in enumerate(s)]
print(n)
print(*h)
print(*s)
print(*t)
