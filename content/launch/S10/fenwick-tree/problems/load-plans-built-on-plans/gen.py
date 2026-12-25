import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
def val():
    if kind == "big":
        return rng.randint(999000, 10**6)
    return rng.randint(0, 9)
print(n, m, q)
print(*[val() for _ in range(n)])
for k in range(1, m + 1):
    if kind == "path":
        p = k - 1
    elif kind == "star":
        p = 0
    elif kind == "deep":
        p = max(0, k - rng.randint(1, 3))
    elif kind == "broom":
        p = k - 1 if k <= m // 2 else m // 2
    else:
        p = rng.randint(0, k - 1)
    h = rng.randint(1, n)
    if kind in ("star", "broom") and rng.random() < 0.6:
        h = rng.randint(1, min(2, n))
    print(p, h, val())
for _ in range(q):
    v = rng.randint(0, m)
    if kind in ("path", "broom") or kind == "big" and m:
        v = rng.randint(m // 2, m)
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind == "big" or rng.random() < 0.3:
        l, r = 1, n
    print(v, l, r)
