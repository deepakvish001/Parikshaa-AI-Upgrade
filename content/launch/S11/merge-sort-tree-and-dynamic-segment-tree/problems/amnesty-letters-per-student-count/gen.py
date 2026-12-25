import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
top = 10**6
if kind == "tiny":
    f, v = arr(n, 0, 5), 5
elif kind == "few":
    f, v = [rng.choice([3, 6, 9]) for _ in range(n)], 10
elif kind == "same":
    f, v = [top] * n, top
elif kind == "stairs":
    f, v = [top - i for i in range(n)], top
elif kind == "high":
    f, v = arr(n, top - 40000, top), top
else:
    f, v = arr(n, 0, top), top
print(n, q)
print(*f)
cap = top
for j in range(q):
    r = rng.random()
    if kind in ("same", "stairs", "high"):
        if j >= q - q // 10 or r < 0.05:
            l, rr = sorted([rng.randint(1, n), rng.randint(1, n)])
            print(3, l, rr)
        elif kind == "high" and r < 0.35:
            print(2, rng.randint(1, n), rng.randint(cap, top) if rng.random() < 0.7 else top)
        else:
            cap = max(0, cap - rng.randint(1, 3))
            print(1, 1 if r < 0.8 else rng.randint(1, 3), n if r < 0.8 else n - rng.randint(0, min(2, n - 3)) if n > 5 else n, cap)
        continue
    l, rr = sorted([rng.randint(1, n), rng.randint(1, n)])
    if rng.random() < 0.3:
        l, rr = 1, n
    if j == q - 1 or r < 0.3:
        print(3, l, rr)
    elif r < 0.55:
        print(2, rng.randint(1, n), rng.randint(0, v))
    else:
        c = rng.randint(0, v) if kind in ("tiny", "few") else int(v * (1 - j / q) * rng.random() ** 0.3)
        print(1, l, rr, c)
