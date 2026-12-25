import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
if kind in ("path", "path2"):
    P = list(range(1, n))
elif kind == "star":
    P = [1] * (n - 1)
elif kind == "binary":
    P = [i // 2 for i in range(2, n + 1)]
elif kind == "broom":
    h = max(1, n // 2)
    P = [i - 1 if i <= h else h for i in range(2, n + 1)]
elif kind == "comb":
    h = max(1, n // 2)
    P = [i - 1 if i <= h else i - h for i in range(2, n + 1)]
elif kind == "deep":
    P = [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
else:
    P = [rng.randint(1, i - 1) for i in range(2, n + 1)]
mode = rng.choice(["few", "many", "skew", "distinct", "one"]) if kind != "path2" else "distinct"
if len(A) > 3:
    mode = A[3]
if mode == "few":
    S = [rng.randint(1, min(n, 3)) for _ in range(n)]
elif mode == "many":
    S = [rng.randint(1, n) for _ in range(n)]
elif mode == "skew":
    S = [min(rng.randint(1, n), rng.randint(1, n), rng.randint(1, n)) for _ in range(n)]
elif mode == "distinct":
    S = perm(n)
else:
    S = [n] * n
size = [1] * (n + 1)
for v in range(n, 1, -1):
    size[P[v - 2]] += size[v]
Q = []
for v in range(1, n + 1):
    r = rng.random()
    if r < 0.45:
        q = rng.randint(1, size[v])
    elif r < 0.65:
        q = size[v]
    elif r < 0.75:
        q = min(n, size[v] + 1)
    elif r < 0.85:
        q = 1
    else:
        q = max(1, size[v] - 1)
    Q.append(q)
print(n)
if n > 1:
    print(*P)
print(*S)
print(*Q)
