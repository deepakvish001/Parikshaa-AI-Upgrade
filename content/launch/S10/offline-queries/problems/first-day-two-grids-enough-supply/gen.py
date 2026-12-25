import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
m = q = n
big = 5 if n <= 60 else 10**6
c = arr(n, 1, big)
if kind == "big":
    c = [10**6] * n
lines = []
for i in range(2, n + 1):
    if kind == "path":
        lines.append((i - 1, i))
    elif kind == "star":
        lines.append((1, i))
    else:
        lines.append((rng.randint(1, n), rng.randint(1, n)))
while len(lines) < m:
    lines.append((rng.randint(1, n), rng.randint(1, n)))
if kind == "late":
    lines = [(1, 1)] * (m - n + 1) + [(i - 1, i) for i in range(2, n + 1)]
print(n, m, q)
print(*c)
for u, v in lines:
    print(u, v)
total = sum(c)
for _ in range(q):
    a, b = rng.randint(1, n), rng.randint(1, n)
    need = rng.randint(1, total + 2 if rng.random() < 0.6 else max(c) * 3)
    if kind == "edge":
        need = c[a - 1] + c[b - 1]
    if kind in ("late", "never"):
        need = total + 1 if kind == "never" else rng.randint(total // 2, total)
    print(a, b, need)
