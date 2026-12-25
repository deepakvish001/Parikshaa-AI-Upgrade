import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, kind = A[1], A[2], A[3], A[4]
print(n, q)
if kind == "same":
    print(*[top] * n)
elif kind == "rise":
    print(*[min(top, i + 1) for i in range(n)])
else:
    print(*arr(n, 0, top))
made = 1
for i in range(q):
    roll = rng.random()
    t = 1 if roll < 0.3 else 2 if roll < 0.6 else 3
    v = rng.randrange(made)
    u = rng.randrange(made)
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    w = rng.randint(0, top)
    x = rng.randint(1, n)
    if kind == "edges":
        l, r = 1, rng.choice([1, n, max(1, n - 1)]) if rng.random() < 0.5 else n
        if rng.random() < 0.5:
            l, r = rng.choice([1, min(2, n), n]), n
    elif kind == "long":
        t = 1 if i < q // 2 else (2 if i % 4 == 0 else 3)
        v = made - 1 if i < q // 2 else rng.randrange(made)
        l, r = 1, n - rng.randint(0, min(3, n - 1))
    elif kind == "whole":
        l, r = 1, n
    if t == 1:
        print(1, v, x, w)
        made += 1
    elif t == 2:
        print(2, v, u, l, r)
        made += 1
    else:
        print(3, v, l, r)
