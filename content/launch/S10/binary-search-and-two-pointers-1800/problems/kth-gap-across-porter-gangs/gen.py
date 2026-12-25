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


n, kind = A[1], A[2]
top = 20
if kind == "random":
    a = arr(n, 1, top)
    g = arr(n, 1, min(n, 3))
elif kind == "two":
    a = arr(n, 1, top)
    g = arr(n, 1, 2)
elif kind == "equal":
    a = [7] * n
    g = arr(n, 1, min(n, 2))
elif kind == "onegang":
    a = arr(n, 1, top)
    g = [1] * n
    if rng.random() < 0.5:
        g[0] = 2
elif kind == "alone":
    a = arr(n, 1, top)
    g = perm(n)
elif kind == "blocks":
    g = arr(n, 1, min(n, 3))
    a = [x * 100 + rng.randint(0, 3) for x in g]
elif kind == "wide":
    a = arr(n, 1, 10**9)
    g = arr(n, 1, 100)
elif kind == "half":
    a = arr(n, 1, 10**9)
    g = arr(n, 1, 2)
elif kind == "solo":
    a = arr(n, 1, 10**9)
    g = perm(n)
elif kind == "clumps":
    g = arr(n, 1, 2)
    a = [1 if x == 1 else 10**9 for x in g]
    for i in range(0, n, 7):
        a[i] = 10**9 - a[i] + 1
else:
    a = [rng.randint(1, 3) for _ in range(n)]
    g = arr(n, 1, 5)
count = {}
for x in g:
    count[x] = count.get(x, 0) + 1
allowed = n * (n - 1) // 2 - sum(c * (c - 1) // 2 for c in count.values())
mode = rng.random()
if kind in ("random", "two", "equal", "onegang", "alone", "blocks"):
    k = rng.randint(1, max(1, allowed))
    if mode < 0.2:
        k = allowed + rng.randint(1, 3)
    elif mode < 0.3:
        k = max(1, allowed)
else:
    k = max(1, rng.randint(allowed // 3, max(allowed, 1)))
    if A[0] % 5 == 0:
        k = max(1, allowed)
    if A[0] % 7 == 0:
        k = allowed + 1
k = min(k, 1250000000)
print(n, k)
print(*a)
print(*g)
