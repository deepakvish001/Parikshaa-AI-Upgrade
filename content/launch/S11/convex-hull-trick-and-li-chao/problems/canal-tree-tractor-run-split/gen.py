import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "path":
    up = list(range(1, n))
elif kind in ("star",):
    up = [1] * (n - 1)
elif kind == "comb":
    up = [(i - 2 if i % 2 == 0 else i - 2) if i % 2 == 0 else i - 1 for i in range(2, n + 1)]
    up = [max(1, v) for v in up]
elif kind == "broom":
    up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
    up = [max(1, v) for v in up]
elif kind == "binary":
    up = [i // 2 for i in range(2, n + 1)]
else:
    up = [rng.randint(max(1, i - 3) if kind in ("deep", "envelope") else 1, i - 1) for i in range(2, n + 1)]
w, s, g = [], [], []
for i in range(1, n + 1):
    if n <= 20:
        x, m, b = rng.randint(1, 9), rng.randint(0, 9), rng.randint(0, 30)
    elif kind == "big":
        x, m, b = rng.randint(10**5 - 100, 10**5), rng.randint(10**5 - 100, 10**5), rng.randint(10**9 - 1000, 10**9)
    else:
        x, m, b = rng.randint(1, 10**5), rng.randint(0, 10**5), rng.randint(0, 10**9)
    w.append(x)
    s.append(m)
    g.append(b)
if kind == "envelope" or (kind in ("path", "comb", "broom") and n > 20 and rng.random() < 0.7):
    for i in range(n):
        m = rng.randint(0, 40000)
        s[i] = m
        g[i] = 400000000 - 0 + (40000 - m) * (40000 - m) // 4 + rng.randint(0, 3)
        w[i] = rng.randint(1, 20000)
print(n)
if n > 1:
    print(*up)
print(*w)
print(*s)
print(*g)
