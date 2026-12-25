import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "alldiff":
    h = list(range(1, n + 1))
    rng.shuffle(h)
elif kind == "one":
    h = [rng.randint(1, n)] * n
elif kind == "two":
    h = [rng.randint(1, min(2, n)) for _ in range(n)]
elif kind == "blocks":
    h = []
    k = max(1, min(n, 5))
    while len(h) < n:
        h += [rng.randint(1, k)] * rng.randint(1, max(1, n // 6))
    h = h[:n]
elif kind == "many":
    h = [rng.randint(1, max(1, n // 2)) for _ in range(n)]
else:
    h = [rng.randint(1, max(1, min(n, rng.choice([2, 3, 4, 10])))) for _ in range(n)]
top = 30 if n <= 10 else 10**9
r = rng.sample(range(1, top + 1), n)
mode = A[3] if len(A) > 3 else "random"
if mode == "down":
    r.sort(reverse=True)
elif mode == "up":
    r.sort()
elif mode == "trap":
    r.sort()
    r = r[n // 2 :] + r[: n // 2]
elif mode == "high":
    r = [10**9 - x for x in rng.sample(range(n * 2), n)]
print(n)
print(*h)
print(*r)
