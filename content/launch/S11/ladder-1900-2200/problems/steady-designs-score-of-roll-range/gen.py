import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind == "same":
    c = [1] * n
elif kind == "distinct":
    c = list(range(1, n + 1))
    rng.shuffle(c)
elif kind == "two":
    c = [rng.choice([1, min(2, n)]) for _ in range(n)]
elif kind == "root":
    k = max(1, int(n ** 0.5))
    c = [1 + i % k for i in range(n)]
    rng.shuffle(c)
elif kind == "stairs":
    c = []
    d = 1
    while len(c) < n:
        c += [d] * d
        d += 1
    c = c[:n]
    rng.shuffle(c)
elif kind == "few":
    c = arr(n, 1, min(n, 4))
else:
    c = arr(n, 1, max(1, rng.randint(1, n)))
print(n, q)
print(*c)
for _ in range(q):
    if kind in ("root", "stairs", "distinct") and rng.random() < 0.9:
        l = rng.randint(1, max(1, n // 50 + 1))
        r = rng.randint(max(l, n - n // 50 - 1), n)
    elif kind == "short":
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 5))
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    print(l, r)
