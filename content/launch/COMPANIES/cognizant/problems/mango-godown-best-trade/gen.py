import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
hi = 20 if n <= 60 else 10**9
d = rng.randint(1, max(1, n // 2))
c = rng.randint(0, 3 if n <= 60 else 100)
p = arr(n, 1, hi)
if kind == "up":
    p.sort()
elif kind == "down":
    p.sort(reverse=True)
elif kind == "same":
    p = [p[0]] * n
elif kind == "far":
    d = rng.randint(n - 1, n + 2) if n > 1 else 1
    d = max(1, min(d, 10**5))
elif kind == "early":  # kills: no wait rule
    d = max(1, n // 2)
    c = 0
    p[0] = hi
    p[1 % n] = 1
    p[2 % n] = hi
elif kind == "rent":  # kills: rent taken after choosing the cheapest price
    c = 10**4
    d = 1
    p = [10**9 - 1000000] * n
    p[0] = 1
    p[n // 2] = 2
    p[-1] = 10**9
elif kind == "bigup":
    d = n - 1 if n > 1 else 1
    c = 0
    p = [1] + [10**9] * (n - 1)
print(n, d, c)
print(*p)
