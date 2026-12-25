import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
small = n <= 16
K = rng.randint(1, n)
F = rng.randint(0, 20) if small else rng.randint(0, 10**6)
m = arr(n, 1, 9 if small else 1000)
r = arr(n, 1, 9 if small else 10**4)
if kind == "free":
    F = 0
elif kind == "dear":
    F = 200 if small else 10**7
    K = rng.randint(1, max(1, n // 2))
elif kind == "down":
    r = sorted(r, reverse=True)
elif kind == "up":
    r = sorted(r)
elif kind == "same":
    r = [r[0]] * n
elif kind == "two":
    r = [rng.choice([1, 9 if small else 10**4]) for _ in range(n)]
elif kind == "short":
    K = rng.randint(1, min(n, 3))
    F = 40 if small else 10**6
elif kind == "full":
    K = n
elif kind == "cheapfirst":
    K = max(2, n // 2)
    r = arr(n, 5, 9 if small else 10**4)
    r[0] = 1
    F = 30 if small else 10**7
elif kind == "curve":
    K = n if rng.random() < 0.5 else max(1, n // 2)
    r = [max(1, (9 if small else 10**4) - i * (8 if small else 9999) // max(1, n - 1)) for i in range(n)]
    F = 10 if small else 10**7
    m = [1 if small else 1000] * n
print(n, K, F)
for x, y in zip(m, r):
    print(x, y)
