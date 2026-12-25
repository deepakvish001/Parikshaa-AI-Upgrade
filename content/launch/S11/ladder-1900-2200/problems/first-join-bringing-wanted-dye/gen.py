import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, q, kind = A[1], A[2], A[3], A[4]
print(n, m, q)
if kind == "one":
    d = [1] * n
elif kind == "far":
    d = [1] * n
    d[-1] = 2
elif kind == "ends":
    d = [3] * n
    d[0] = 1
    d[-1] = 2
elif kind == "all":
    d = perm(n)
elif kind == "few":
    d = [rng.randint(1, min(n, 3)) for _ in range(n)]
else:
    d = [rng.randint(1, n) for _ in range(n)]
print(*d)
order = perm(m) if m else []
for i in range(m):
    if kind in ("far", "ends") and n > 1:
        k = i % (n - 1)
        if kind == "ends":
            k = (order[i] - 1) % (n - 1)
        print(k + 1, k + 2)
    elif kind == "star":
        print(1, rng.randint(1, n))
    else:
        print(rng.randint(1, n), rng.randint(1, n))
for i in range(q):
    u = rng.randint(1, n)
    if kind == "far":
        c = 2
        u = rng.randint(1, min(n, 100))
    elif kind == "ends":
        c = rng.randint(1, 2)
    elif kind == "one":
        c = rng.randint(1, min(n, 2))
    elif kind == "few":
        c = rng.randint(1, min(n, 3))
    else:
        c = d[rng.randrange(n)] if rng.random() < 0.8 else rng.randint(1, n)
    print(u, c)
