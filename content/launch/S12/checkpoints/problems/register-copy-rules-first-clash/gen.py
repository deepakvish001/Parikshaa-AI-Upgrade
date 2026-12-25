import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == "period":
    p = rng.randrange(1, max(2, n // 3) + 1)
    value = [rng.randrange(-5, 6) for _ in range(p)]
    value = [value[i % p] + (i // p) * 3 for i in range(n)]
elif kind == "line":
    value = [7 * i for i in range(n)]
elif kind == "flat":
    value = [4] * n
else:
    value = None
if kind == "long":
    for k in range(q):
        ln = n - rng.randrange(1, min(n, 4)) if n > 1 else 1
        a = rng.randrange(1, n - ln + 2)
        b = rng.randrange(1, n - ln + 2)
        print(a, b, ln, 1000 * (b - a))
    sys.exit()
bad_at = rng.randrange(q // 2, q) if rng.random() < 0.7 else -1
if kind == "late":
    bad_at = q - 1
step = rng.randrange(1, max(2, n // 2)) if kind == "period" else 1
for k in range(q):
    if value is None:
        ln = rng.randrange(1, rng.choice([2, 3, n]) + 1) if n > 1 else 1
        ln = min(ln, n)
        a = rng.randrange(1, n - ln + 2)
        b = rng.randrange(1, n - ln + 2)
        print(a, b, ln, rng.randrange(-2, 3))
        continue
    if kind == "period":
        shift = p * rng.randrange(0, max(1, n // p))
        if shift >= n:
            shift = 0
        ln = rng.randrange(1, rng.choice([3, max(1, n // 8), n - shift]) + 1)
        ln = max(1, min(ln, n - shift))
        a = rng.randrange(1, n - shift - ln + 2)
        b = a + shift
    else:
        ln = rng.randrange(1, rng.choice([3, max(1, n // 8), n]) + 1)
        ln = min(ln, n)
        a = rng.randrange(1, n - ln + 2)
        b = rng.randrange(1, n - ln + 2)
        if kind == "late":
            ln = min(ln, max(1, n // 2))
    d = value[b - 1] - value[a - 1]
    if k == bad_at:
        d += rng.choice([-1, 1])
    print(a, b, ln, d)
