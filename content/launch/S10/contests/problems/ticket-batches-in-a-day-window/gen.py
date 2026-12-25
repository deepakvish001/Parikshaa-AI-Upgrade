import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, q = A[1], A[2], A[3]
g = rng.randint(0, 5)
a = [rng.randint(1, 20) for _ in range(n)]
ql = []
if kind == "same":
    a = [rng.randint(1, 3)] * n
elif kind == "inc":
    g = rng.randint(0, 3)
    a = sorted(rng.randint(1, 30) for _ in range(n))
elif kind == "dec":
    g = rng.randint(1, 4)
    a = sorted((rng.randint(1, 30) for _ in range(n)), reverse=True)
elif kind == "two":
    g = rng.randint(3, 6)
    a = [rng.choice([5, 10]) for _ in range(n)]
elif kind == "zero":
    g = 0
elif kind == "huge":
    g = 100000
elif kind == "edge":
    g = 3
    a = [rng.choice([1, 4, 7, 10, 13]) for _ in range(n)]
elif kind == "big":
    g = rng.randint(1, 30)
    a = [rng.randint(1, 100000) for _ in range(n)]
elif kind == "mid":
    g = 100000 // n * 2
    a = [rng.randint(1, 100000) for _ in range(n)]
elif kind == "stack":
    g = 100000
    a = []
    v = 100000
    while len(a) < n:
        a.append(v)
        v -= 2
        if v < 1 or len(a) % 2000 == 0:
            a.append(100000)
            v = 99998
    a = a[:n]
elif kind == "comb":
    g = 1
    a = [1 + 2 * (i % (n // 2)) + (i >= n // 2) for i in range(n)]
elif kind == "wide":
    g = 40000
    a = [100000 - i for i in range(n)]
for i in range(q):
    l = rng.randint(1, n)
    r = rng.randint(1, n)
    if kind in ("big", "mid", "stack", "comb", "wide") and i % 2 == 0:
        l, r = rng.randint(1, max(1, n // 20)), n - rng.randint(0, n // 20)
    ql.append((min(l, r), max(l, r)))
print(n, q, g)
print(*a)
for l, r in ql:
    print(l, r)
