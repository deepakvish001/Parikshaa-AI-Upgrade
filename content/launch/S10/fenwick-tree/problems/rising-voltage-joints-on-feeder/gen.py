import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = 10**9 if kind == "big" else 10**5 if kind == "long" else 4
if kind == "same":
    v = [3] * n
elif kind == "up":
    v = list(range(1, n + 1))
elif kind == "zig":
    v = [1 + i % 2 for i in range(n)]
else:
    v = [rng.randint(1, big) for _ in range(n)]
print(n, q)
print(*v)
for k in range(q):
    ask = k == q - 1 or rng.random() < (0.9 if kind == "long" else 0.5)
    if ask:
        if kind == "long":
            l, r = rng.randint(1, 1 + n // 100), n - rng.randint(0, n // 100)
        else:
            l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
        print(2, l, r)
    else:
        i = rng.choice((1, n)) if kind == "ends" else rng.randint(1, n)
        x = 3 if kind == "same" and rng.random() < 0.7 else rng.randint(1, n if kind == "up" else big)
        print(1, i, x)
