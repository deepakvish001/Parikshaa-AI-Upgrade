import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind in ("big", "long"):
    rate = [rng.randint(95, 100) for _ in range(n)]
elif kind == "same":
    rate = [4] * n
else:
    rate = [rng.randint(1, 9) for _ in range(n)]
print(*rate)
for k in range(q):
    ask = k == q - 1 or rng.random() < (0.6 if kind == "long" else 0.45)
    if kind in ("long", "big"):
        l, r = rng.randint(1, 1 + n // 50), n - rng.randint(0, n // 50)
    elif kind == "points":
        l = r = rng.randint(1, n)
    elif kind == "prefix":
        l, r = 1, rng.randint(1, n)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if ask:
        print(2, l, r)
    else:
        print(1, l, r, 1000 if kind in ("long", "big") else rng.randint(1, 5))
