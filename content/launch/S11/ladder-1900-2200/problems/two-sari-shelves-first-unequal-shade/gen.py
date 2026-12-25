import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind = A[1], A[2], A[3]
if kind == "same":
    s = [rng.choice([1, 10**9])] * n
elif kind == "two":
    s = [rng.choice([1, 2]) for _ in range(n)]
elif kind == "trap":
    s = [[1, 4, 2, 3, 5, 8, 6, 7][i % 8] for i in range(n)]
elif kind == "distinct":
    s = perm(n)
elif kind == "big":
    s = [rng.randint(10**9 - n, 10**9) for _ in range(n)]
elif kind == "period":
    s = [(i % 500) * 1000 + 1 for i in range(n)]
else:
    s = [rng.randint(1, 5) for _ in range(n)]
print(n, q)
print(*s)
for i in range(q):
    if kind == "period":
        w = n // 2
        a = rng.randint(1, n - w + 1)
        b = a
        if a + 500 + w - 1 <= n:
            b = a + 500
        if i % 4 == 0 and b + w <= n:
            b += 1
        print(a, a + w - 1, b, b + w - 1)
        continue
    w = rng.randint(1, n)
    if n > 1000:
        w = rng.randint(n // 2, n)
    a = rng.randint(1, n - w + 1)
    b = rng.randint(1, n - w + 1)
    v = w
    if kind != "trap" and rng.random() < 0.2:
        v = rng.randint(1, n - b + 1)
    if kind == "trap" and w > 1 and rng.random() < 0.6:
        w = v = 2 * rng.randint(1, max(1, min(n, 8) // 2))
        w = v = min(w, n)
        a = rng.randint(1, n - w + 1)
        b = rng.randint(1, n - w + 1)
    print(a, a + w - 1, b, b + v - 1)
