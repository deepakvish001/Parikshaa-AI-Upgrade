import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

total, kind = A[1], A[2]
m = rng.randint(max(0, total - 50000), min(total, 50000))
if kind == "norack":
    m = 0
elif kind == "nobundle":
    m = total
elif kind in ("low", "high", "half", "zero", "alt"):
    m = total // 2
n = total - m
lim = 3 if kind in ("tiny", "zero") else (10**6 if kind in ("wide", "half", "alt") else 8)
a = sorted(rng.randint(-lim, lim) for _ in range(m))
b = sorted(rng.randint(-lim, lim) for _ in range(n))
if kind == "low":
    a = sorted(rng.randint(1, 50) for _ in range(m))
    b = sorted(rng.randint(-50, 0) for _ in range(n))
elif kind == "high":
    a = sorted(rng.randint(-50, 0) for _ in range(m))
    b = sorted(rng.randint(1, 50) for _ in range(n))
elif kind == "alt":
    a = list(range(-m, m, 2))[:m]
    b = list(range(-n + 1, n + 1, 2))[:n]
print(m, n)
if m:
    print(*a)
if n:
    print(*b)
