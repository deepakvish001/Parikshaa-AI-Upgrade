import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
V = 10**9 if n > 20 else 6
a = arr(n, 0, V)
if kind == "equal":
    a = [rng.randint(1, V)] * n
if kind == "small":
    a = arr(n, 0, 2)
if kind == "zeros":
    a = [0 if rng.random() < 0.4 else rng.randint(1, V) for _ in range(n)]
if kind == "hub":
    a = arr(n, 0, max(1, V // 5))
    a[rng.randrange(n)] = V
if kind == "ends":
    a[0] = a[-1] = V
if kind == "alt":
    a = [V - rng.randint(0, 2) if i % 2 == 0 else rng.randint(0, 2) for i in range(n)]
if kind == "big":
    a = [V] * n
if kind == "middle":
    a = arr(n, V // 2, V)
    a[0] = a[-1] = V
if kind == "odd" and n % 2 == 0 and n > 3:
    n -= 1
    a = a[:-1]
print(n)
print(*a)
