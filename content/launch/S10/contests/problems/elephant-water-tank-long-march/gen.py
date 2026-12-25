import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind in ("small", "tiny"):
    cap = rng.randint(0, 10 if kind == "small" else 2)
    lim = 8 if kind == "small" else 2
    a = arr(n, -lim, lim)
elif kind == "random":
    cap = rng.randint(10**8, 10**9)
    lim = cap
    a = arr(n, -cap // 50, cap // 50)
elif kind == "wild":
    cap = 10**9
    lim = 10**9
    a = arr(n, -10**9, 10**9)
elif kind == "drain":
    cap = 10**9
    lim = 10**5
    a = [rng.choice([-1, -1, -2, 0, 1]) * rng.randint(0, 10**4) for _ in range(n)]
elif kind == "rich":
    cap = 10**9
    lim = 10**9
    a = [10**9 if rng.random() < 0.9 else -rng.randint(0, 1000) for _ in range(n)]
elif kind == "refill":
    cap = 10**9
    lim = 10**9
    a = [10**9 if i % 2 == 0 else -10**9 for i in range(n)]
elif kind == "zero":
    cap = 10
    lim = 10
    a = [10 if i % 2 == 0 else -10 for i in range(n)]
else:
    cap = 10**9
    lim = 3
    a = [rng.choice([1, -1]) for _ in range(n)]
print(n, q, cap)
print(*a)
for j in range(q):
    changes = 0.02 if kind in ("drain", "rich", "refill") else 0.4
    if j < q - 1 and rng.random() < changes:
        i = rng.randint(1, n)
        if kind == "refill" or kind == "zero":
            v = rng.choice([lim, -lim, 0])
        elif kind == "rich":
            v = rng.choice([10**9, 10**9, -rng.randint(0, 10**9)])
        elif kind == "drain":
            v = rng.randint(-10**4, 10**4)
        elif kind == "random":
            v = rng.randint(-cap // 20, cap // 20)
        else:
            v = rng.randint(-lim, lim)
        print(1, i, v)
    else:
        l = 1 if rng.random() < 0.3 else rng.randint(1, n)
        w = cap if rng.random() < 0.4 else (0 if rng.random() < 0.15 else rng.randint(0, cap))
        print(2, l, w)
