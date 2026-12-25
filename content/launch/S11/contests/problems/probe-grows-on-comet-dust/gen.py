import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "tiny":
    a = [rng.randint(1, 6) for _ in range(n)]
elif kind == "powers":
    a = [min(10**9, 2 ** rng.randint(0, 29) + rng.choice([-1, 0, 0, 1]) or 1) for _ in range(n)]
elif kind == "chain":
    a, s = [], 1
    for _ in range(n):
        x = min(10**9, s if rng.random() < 0.9 else s + 1)
        a.append(x)
        s = s + x
        if s > 10**9:
            s = rng.randint(1, 3)
    rng.shuffle(a)
elif kind == "big":
    a = [rng.randint(10**9 - 5, 10**9) for _ in range(n)]
elif kind == "same":
    a = [rng.choice([7, 7, 7, 8])] * n
elif kind in ("slow", "slowbig"):
    top = 10**9 if kind == "slowbig" else 30 * n
    a = [rng.randint(1, top) for _ in range(n)]
else:
    a = [rng.randint(1, rng.choice([10, 100, 10**9])) for _ in range(n)]
print(n, q)
print(*a)
for _ in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind in ("slow", "slowbig", "big") and rng.random() < 0.9:
        l, r = rng.randint(1, 50), n - rng.randint(0, 50)
        l, r = max(1, min(l, n)), max(1, min(n, max(r, l)))
    if kind == "big":
        m = rng.choice([10**9, 10**9 - 3, 1])
    elif kind == "slow":
        m = rng.randint(100, 10000)
    elif kind == "slowbig":
        m = rng.randint(10**5, 10**9)
    else:
        m = rng.choice([1, rng.randint(1, 10), a[rng.randint(l, r) - 1], max(1, min(a[l - 1:r]) - 1), min(a[l - 1:r]) if r - l < 200 else 2])
    print(l, r, m)
