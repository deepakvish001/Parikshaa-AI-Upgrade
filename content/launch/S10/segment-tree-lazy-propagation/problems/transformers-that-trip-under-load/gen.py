import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
if kind in ("big", "churn", "tiny", "slow"):
    n, q = 50000, 20000
else:
    n, q, V = A[2], A[3], A[4]
if kind in ("big", "slow"):
    cap = [10**6] * n
elif kind == "churn":
    cap = arr(n, 1, 50)
elif kind == "tiny":
    cap = arr(n, 1, 10**6)
elif kind == "equal":
    cap = [V] * n
else:
    cap = arr(n, 1, V)
print(n, q)
print(*cap)
for i in range(q):
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    t = 2 if rng.random() < 0.3 else 1
    if kind in ("big", "slow"):
        t = 1
        l = rng.randint(1, 3)
        r = n - rng.randint(0, 2)
        x = rng.randint(1, 20) if kind == "slow" else rng.randint(20, 100)
        c = 10**6
    elif kind == "churn":
        x = rng.randint(1, 3)
        c = rng.randint(1, 10)
    elif kind == "tiny":
        r = min(n, l + rng.randint(0, 3))
        x = rng.randint(1, 10**6)
        c = rng.randint(1, 10**6)
    else:
        x = rng.randint(1, V)
        c = min(10**6, rng.randint(1, 2 * V))
        if kind == "full":
            l, r = 1, n
    if i == q - 1:
        t = 1
    if t == 1:
        print(1, l, r, x)
    else:
        print(2, l, c)
