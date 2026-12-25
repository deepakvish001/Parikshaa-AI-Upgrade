import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
L = rng.randint(1, min(n, 3))
R = rng.randint(L, min(n, L + 4))
top = 20 if n <= 20 else 10**9
a = arr(n, 1, top)
if kind == "wide":
    L, R = 1 + rng.randint(0, min(n - 1, 2)), n
elif kind == "exact":
    L = R = rng.randint(1, min(n, 4))
    if n % L and rng.random() < 0.8:
        n = max(L, n - n % L)
        a = a[:n]
elif kind == "up":
    a = sorted(a)
    L, R = max(1, n // 10), max(1, n // 2)
elif kind == "down":
    a = sorted(a, reverse=True)
    L, R = max(1, n // 10), max(1, n // 2)
elif kind == "equal":
    a = [a[0]] * n
elif kind == "spikes":
    a = [top if rng.random() < 0.1 else rng.randint(1, max(1, top // 100)) for _ in range(n)]
elif kind == "longmin":
    L = max(1, n // 3)
    R = min(n, L + max(1, n // 6))
elif kind == "half":
    L, R = max(1, n // 2), n
print(n, L, R)
print(*a)
