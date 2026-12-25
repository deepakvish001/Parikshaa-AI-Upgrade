import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, q = A[1], A[2], A[3]
r = int(n ** 0.5) + 1
big = 100000
if kind == "rand":
    value = arr(n, 1, 6)
elif kind == "wide":
    value = arr(n, 1, big)
elif kind == "inc":
    value = [i + 1 for i in range(n)]
elif kind == "dec":
    value = [n - i for i in range(n)]
elif kind == "flat":
    value = [rng.choice([5, 5, 5, 6]) for _ in range(n)]
elif kind == "saw":
    value = [i % r + 1 + (i // r) * (r // 2) for i in range(n)]
elif kind == "peak":
    value = [rng.randint(1, 1000) for i in range(n)]
    for _ in range(max(1, n // (3 * r))):
        value[rng.randrange(n)] = rng.randint(1001, big)
else:
    value = [min(big, 2 * i + rng.randint(1, 5)) for i in range(n)]
print(n, q)
print(*value)
for i in range(q):
    change = rng.random() < (0.5 if kind in ("rand", "flat", "wide") else 0.25) and i != q - 1
    if change:
        x = rng.randint(1, n)
        if kind in ("inc", "noisy", "saw"):
            y = rng.choice([1, 1, big, value[x - 1], max(1, value[x - 1] - r), rng.randint(1, max(1, min(big, 2 * n)))])
        elif kind == "dec":
            y = rng.choice([1, big, rng.randint(1, n)])
        elif kind == "wide":
            y = rng.randint(1, big)
        elif kind == "peak":
            y = rng.choice([1, rng.randint(1, big)])
        else:
            y = rng.randint(1, 7)
        value[x - 1] = y
        print(1, x, y)
    else:
        if kind in ("inc", "noisy", "saw", "dec", "peak") or rng.random() < 0.3:
            a = rng.randint(1, max(1, min(n, 2 * r)))
            b = rng.randint(max(a, n - 2 * r), n)
        else:
            a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
        print(2, a, b)
