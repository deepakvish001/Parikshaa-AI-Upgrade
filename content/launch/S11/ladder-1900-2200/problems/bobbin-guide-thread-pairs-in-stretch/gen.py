import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind == "same":
    h = [5] * n
elif kind == "two":
    h = [rng.choice([1, 2]) for _ in range(n)]
elif kind == "three":
    h = arr(n, 1, 3)
elif kind == "up":
    h = [i * 19 + 1 for i in range(n)]
elif kind == "down":
    h = [1000000 - i * 19 for i in range(n)]
elif kind == "valley":
    h = [abs(i - n // 2) * 2 + 1 + (i > n // 2) for i in range(n)]
elif kind == "walls":
    h = [1000000 if i in (0, n - 1) else rng.randint(1, 5) for i in range(n)]
elif kind == "zigzag":
    h = [1000000 - i if i % 2 == 0 else i + 1 for i in range(n)]
else:
    h = arr(n, 1, 1000000)
print(n, q)
print(*h)
for _ in range(q):
    if rng.random() < (0.9 if kind in ("same", "up", "down", "valley", "walls") else 0.2):
        l = rng.randint(1, min(n, 4))
        r = rng.randint(max(l, n - 3), n)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    print(l, r)
