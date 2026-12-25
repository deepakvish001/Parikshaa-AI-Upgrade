import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, kind = A[1], A[2], A[3], A[4]
print(n, q)
if kind == "same":
    a = [top] * n
elif kind == "two":
    a = [rng.choice([1, top]) for _ in range(n)]
elif kind == "rise":
    a = [1 + i * (top - 1) // max(1, n - 1) for i in range(n)]
elif kind == "high":
    a = [rng.randint(max(1, top - 3), top) for _ in range(n)]
elif kind == "split":
    a = [1 if i < n // 2 else top for i in range(n)]
    rng.shuffle(a)
else:
    a = arr(n, 1, top)
print(*a)
for _ in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind in ("split", "high") or rng.random() < 0.2:
        l, r = rng.randint(1, min(n, 3)), n - rng.randint(0, min(2, n - 3 if n > 3 else 0))
    u, d = rng.randint(1, 9), rng.randint(1, 9)
    if kind == "split":
        u, d = rng.choice([(1000, 1000), (999, 1000), (1000, 999), (1, 1000), (1000, 1)])
    elif rng.random() < 0.2:
        u = d
    print(l, r, u, d)
