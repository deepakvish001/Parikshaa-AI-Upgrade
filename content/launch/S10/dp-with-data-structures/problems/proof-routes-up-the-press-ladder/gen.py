import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind in ("path", "long"):
    par = list(range(1, n))
elif kind == "star":
    par = [1] * (n - 1)
elif kind == "bin":
    par = [i // 2 for i in range(2, n + 1)]
elif kind == "comb":
    par = [max(1, i - 2) if i % 2 else max(1, i - 1) for i in range(2, n + 1)]
else:
    par = [rng.randint(max(1, i - rng.choice([1, 3, n])), i - 1) for i in range(2, n + 1)]
print(n, m)
if n > 1:
    print(*par)
up = [0, 0] + par
for _ in range(m):
    u = rng.randint(1, n)
    if kind == "long":
        u = rng.randint(max(1, n - 50), n)
    v = u
    if kind == "long":
        v = rng.randint(1, min(u, 50))
    else:
        steps = rng.choice([0, 1, 2, 5, n])
        steps = rng.randint(0, steps)
        while steps and v > 1:
            v = up[v]
            steps -= 1
    length = 1
    big = kind in ("long", "star")
    print(u, v, rng.randint(10**9 - 1000, 10**9) if big else rng.randint(1, rng.choice([5, 100, 10**9])))
