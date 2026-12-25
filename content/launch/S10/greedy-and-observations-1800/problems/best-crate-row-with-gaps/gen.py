import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
a = arr(n, 1, 10**6)
d = arr(n, 1, max(1, min(n, 4)))
k = rng.randint(1, max(1, n // 2))
if kind == "ties":
    a = arr(n, 1, 2)
if kind == "equal":
    a = [rng.randint(1, 9)] * n
if kind == "wide":
    d = arr(n, 1, n)
    k = rng.randint(1, min(n, 3))
if kind == "tight":
    reach = [0] * (n + 1)
    best = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        reach[i] = 1 + best[min(n, i + d[i])]
        best[i] = max(best[i + 1], reach[i])
    k = min(n, best[0] + rng.randint(0, 1))
if kind == "inc":
    a = sorted(a)
if kind == "dec":
    a = sorted(a, reverse=True)
if kind == "one":
    k = 1
if kind == "all":
    k = n
    d = [1] * n
if kind == "half":
    d = [1] * n
    k = n // 2
    a = sorted(a, reverse=True)
if kind == "traps":
    a = [1000000] * n
    d = [1 if i % 7 == 6 else rng.randint(n // 3 + 1, n) for i in range(n)]
    k = max(1, n // 7 - 1)
print(n, k)
print(*a)
print(*d)
