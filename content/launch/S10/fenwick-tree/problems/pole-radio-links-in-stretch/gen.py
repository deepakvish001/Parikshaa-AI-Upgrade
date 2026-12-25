import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "flat":
    h = [7] * n
elif kind == "up":
    h = list(range(1, n + 1))
elif kind == "down":
    h = list(range(n, 0, -1))
elif kind == "valley":
    h = [abs(2 * i - n) + 1 for i in range(n)]
elif kind == "walls":
    h = [10**6 if i in (0, n - 1) else rng.randint(1, 3) for i in range(n)]
elif kind == "two":
    h = [rng.randint(1, 2) for _ in range(n)]
elif kind == "zigzag":
    h = [10**6 - i // 2 if i % 2 else 1 for i in range(n)]
elif kind == "few":
    h = [rng.randint(1, 5) for _ in range(n)]
else:
    h = [rng.randint(1, 10**6) for _ in range(n)]
print(n, q)
print(*h)
for _ in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if rng.random() < 0.25 or n > 1000 and rng.random() < 0.8:
        l = rng.randint(1, max(1, n // 100))
        r = n - rng.randint(0, max(0, n // 100 - 1))
    print(l, r)
