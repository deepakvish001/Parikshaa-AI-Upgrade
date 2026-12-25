import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
P = 998244353


def kron(a, b):
    x = int.from_bytes(b"".join(v.to_bytes(10, "little") for v in a), "little")
    y = int.from_bytes(b"".join(v.to_bytes(10, "little") for v in b), "little")
    z = (x * y).to_bytes(10 * (len(a) + len(b)), "little")
    return [int.from_bytes(z[10 * i:10 * i + 10], "little") % P for i in range(len(a))]


hi = 3 if kind in ("tiny", "tinyshift") else P - 1
a = [rng.randint(0, hi) for _ in range(n)]
if a[0] == 0:
    a[0] = 1
if kind in ("shift", "tinyshift", "odd", "nonsquare"):
    s = rng.randint(1, max(1, (n - 1) // 2))
    a = [0] * min(s, n) + a[:n - min(s, n)]
if kind == "far":
    s = rng.randint(n // 4, max(n // 4, (n - 1) // 2))
    a = [0] * s + a[:n - s]
if kind == "sparse":
    a = [v if rng.random() < 0.15 else 0 for v in a]
if kind == "zero":
    a = [0] * n
c = kron(a, a)
first = next((i for i, v in enumerate(c) if v), n)
if kind == "nonsquare" and first < n:
    c[first] = c[first] * 3 % P
if kind == "odd":
    t = rng.randrange(1, n, 2) if n > 1 else 0
    c = [0] * t + [rng.randint(1, P - 1) for _ in range(n - t)]
if kind == "middle":
    c = [0] * (n - 1) + [4]
    if n % 2 == 0:
        c[n - 2], c[n - 1] = 9, rng.randint(0, P - 1)
if kind == "noise":
    c = [rng.randint(0, hi) for _ in range(n)]
    c[0] = rng.randint(1, P - 1)
print(n)
print(*c)
