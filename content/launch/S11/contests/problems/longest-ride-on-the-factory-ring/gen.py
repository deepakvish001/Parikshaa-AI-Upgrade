import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, n, q, kind = A[1], A[2], A[3], A[4]
def around(c, w):
    return (c - 1 + rng.randint(-w, w)) % m + 1
ch = []
if kind == "random":
    p = [rng.randint(1, m) for _ in range(n)]
    ch = [(rng.randint(1, n), rng.randint(1, m)) for _ in range(q)]
elif kind == "clump":
    c = rng.randint(1, m)
    w = max(1, m // 20)
    p = [around(c, w) for _ in range(n)]
    ch = [(rng.randint(1, n), around(c, 2 * w)) for _ in range(q)]
elif kind == "join":
    w = max(1, m // 10)
    p = [around(1, w) for _ in range(n)]
    ch = [(rng.randint(1, n), around(1, w) if rng.random() < 0.7 else rng.randint(1, m)) for _ in range(q)]
elif kind == "same":
    c = rng.randint(1, m)
    p = [c] * n
    d = (c + m // 2 - 1) % m + 1
    ch = [(k % n + 1, d if (k // n) % 2 == 0 else c) for k in range(q)]
elif kind == "spread":
    p = [i % m + 1 for i in range(n)]
    ch = [(rng.randint(1, n), rng.randint(1, m)) for _ in range(q)]
elif kind == "gather":
    p = [rng.randint(1, m) for _ in range(n)]
    c = rng.randint(1, m)
    ch = [(k % n + 1, around(c, 1)) for k in range(q)]
elif kind == "twin":
    a = rng.randint(1, m)
    b = (a + m // 2 - 1) % m + 1
    p = [a if i % 2 else b for i in range(n)]
    gap = max(1, m // 8)
    ch = [(rng.randint(1, n), around(a if rng.random() < 0.5 else b, gap)) for _ in range(q)]
print(m, n, q)
print(*p)
for i, y in ch:
    print(i, y)
