import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, v, kind = A[1], A[2], A[3]
if kind == "same":
    c = [v] * n
elif kind == "distinct":
    c = perm(n)
else:
    c = arr(n, 1, v)
top = 0
seen = {}
for x in c:
    top += seen.get(x, 0)
    seen[x] = seen.get(x, 0) + 1
if kind in ("same", "distinct") or len(A) > 4:
    lo, hi = 0, top
else:
    a, b = rng.randint(0, top), rng.randint(0, top)
    lo, hi = min(a, b), max(a, b)
print(n, lo, hi)
print(*c)
