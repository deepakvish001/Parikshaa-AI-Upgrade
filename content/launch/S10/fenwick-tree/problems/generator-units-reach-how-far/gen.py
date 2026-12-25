import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind in ("big", "long"):
    need = [rng.randint(10**9 - 100, 10**9) for _ in range(n)]
elif kind == "zeros":
    need = [rng.choice((0, 0, 0, 2)) for _ in range(n)]
elif kind == "same":
    need = [3] * n
else:
    need = [rng.randint(0, 6) for _ in range(n)]
print(n, q)
print(*need)
for k in range(q):
    if k < q - 1 and rng.random() < (0.05 if kind == "long" else 0.4):
        i = rng.randint(1, n)
        x = rng.randint(10**9 - 100, 10**9) if kind in ("big", "long") else rng.choice((0, 0, 3, 5))
        need[i - 1] = x
        print(1, i, x)
        continue
    l = rng.randint(1, 1 + n // 50) if kind == "long" else rng.randint(1, n)
    r = rng.randint(max(l, n - n // 50) if kind == "long" else l, n)
    s = sum(need[l - 1:r]) if kind not in ("big", "long") else (r - l + 1) * (10**9 - 50)
    s = max(0, s + rng.choice((-1, 0, 0, 1)))
    if kind == "long" and rng.random() < 0.3:
        s = 10**14
    if kind == "none":
        s = 0
    print(2, l, s)
