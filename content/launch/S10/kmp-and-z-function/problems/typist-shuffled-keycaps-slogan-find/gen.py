import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
L = "abcdefghijklmnopqrstuvwxyz"
if kind == "same":
    p, t = "a" * m, "q" * n
elif kind == "lastodd":
    p, t = "a" * (m - 1) + "b", "z" * n
elif kind == "cycle":
    p = ("abc" * m)[:m]
    t = ("xyz" * n)[:n]
elif kind == "all26":
    p = (L * (m // 26 + 1))[:m]
    q = list(L)
    rng.shuffle(q)
    t = ("".join(q) * (n // 26 + 1))[:n]
else:
    pool = {"two": "ab", "three": "abc7", "digits": "a12", "wide": L + "0123456789", "plant": "abc1"}[kind]
    p = "".join(rng.choice(pool) for _ in range(m))
    t = [rng.choice(pool) for _ in range(n)]
    if kind == "plant" or rng.random() < 0.5:
        at = 0
        while at + m <= n:
            src = [c for c in pool if not c.isdigit()]
            dst = src[:]
            rng.shuffle(dst)
            swap = dict(zip(src, dst))
            t[at:at + m] = [swap.get(c, c) for c in p]
            at += max(1, rng.randint(m // 2, m + 2))
    t = "".join(t)
print(p)
print(t)
