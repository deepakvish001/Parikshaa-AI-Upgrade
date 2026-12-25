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


kind, n, q = A[1], A[2], A[3]
r = int(n ** 0.5)
big = 10000
value = arr(n, 1, 9 if n <= 100 else big)
if kind == "rand":
    mint = arr(n, 1, max(1, min(n, 4)))
elif kind == "one":
    mint = [1] * n
    value = [big] * n
elif kind == "two":
    mint = [1 + i % min(2, n) for i in range(n)]
elif kind == "distinct":
    mint = perm(n)
elif kind == "thr":
    size = r + 1
    mint = [1 + i // size for i in range(n)]
    rng.shuffle(mint)
elif kind == "blocks":
    size = max(1, r + 1)
    mint = [1 + i // size for i in range(n)]
elif kind == "star":
    mint = [1] * (n - n // 4) + [rng.randint(1, n) for _ in range(n // 4)]
    rng.shuffle(mint)
else:
    mint = arr(n, 1, n)
ids = sorted(set(mint))
print(n, q)
print(*value)
print(*mint)
for i in range(q):
    ask = (i % 2 == 1 or i == q - 1) if kind in ("one", "star", "two", "thr", "blocks") else rng.random() < 0.55 or i == q - 1
    if ask:
        if kind in ("one", "star") or rng.random() < 0.4:
            a = rng.randint(1, max(1, min(n, r)))
            b = rng.randint(max(a, n - r), n)
        else:
            a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
        print(2, a, b)
    else:
        if kind == "star":
            m = 1
        else:
            m = rng.choice(ids) if rng.random() < 0.9 else rng.randint(1, n)
        d = big if kind in ("one", "star", "two") else rng.randint(1, 9 if n <= 100 else big)
        print(1, m, d)
