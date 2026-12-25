import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, kind = A[1], A[2], A[3], A[4]
if kind == "powers":
    pool = [2 ** e for e in range(0, 20) if 2 ** e <= top] + [3 ** e for e in range(1, 13) if 3 ** e <= top]
    x = [rng.choice(pool) for _ in range(n)]
elif kind == "rich":
    pool = [v for v in [30, 60, 210, 360, 30030, 510510, 720720, 831600, 6, 12] if v <= top]
    x = [rng.choice(pool) for _ in range(n)]
elif kind == "ones":
    x = [rng.choice([1, 1, 1, 2]) for _ in range(n)]
elif kind == "same":
    x = [top] * n
elif kind == "pairs":
    x = []
    while len(x) < n:
        v = rng.randint(2, top)
        x += [v, v]
    x = x[:n]
else:
    x = arr(n, 1, top)
print(n, q)
print(*x)
for i in range(q):
    if kind == "rich" or kind == "same" or q <= 1:
        l, r = (1, n) if i % 2 == 0 else (rng.randint(1, max(1, n // 10)), rng.randint(max(1, n - n // 10), n))
    elif i % 3 == 0:
        l, r = rng.randint(1, max(1, n // 20)), rng.randint(max(1, n - n // 20), n)
    else:
        l, r = sorted([rng.randint(1, n), rng.randint(1, n)])
    print(l, r)
