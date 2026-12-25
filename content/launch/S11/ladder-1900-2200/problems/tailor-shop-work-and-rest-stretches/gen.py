import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
def pair(lo, hi):
    x, y = rng.randint(lo, hi), rng.randint(lo, hi)
    return min(x, y), max(x, y)
top = 10**6 if n > 50 else 9
a, b = pair(1, min(n, 4))
c, d = pair(1, min(n, 4))
v = arr(n, 0, top)
if kind == "wide":
    a, b, c, d = 1, max(1, n // 2), 1, max(1, n // 2)
elif kind == "exact":
    a = b = rng.randint(1, min(n, 3))
    c = d = rng.randint(1, min(n, 3))
elif kind == "longrest":
    a, b = pair(1, min(n, 3))
    c, d = max(1, n // 4), max(1, n // 3)
elif kind == "longwork":
    a, b = max(1, n // 5), max(1, n // 2)
    c, d = pair(1, min(n, 5))
elif kind == "equal":
    v = [top] * n
elif kind == "never":
    a = b = max(1, (2 * n) // 3)
    c = d = max(1, (2 * n) // 3)
elif kind == "full":
    a, b = 1, n
    c, d = 1, n
    v = [top] * n
print(n, a, b, c, d)
print(*v)
