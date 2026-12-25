import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind == "random":
    nxt = arr(n, 1, n)
elif kind == "cycle":
    nxt = [i % n + 1 for i in range(1, n + 1)]
elif kind == "cycles":
    k = max(1, n // 5)
    nxt = []
    start = 1
    while start <= n:
        end = min(n, start + rng.randint(1, k + 1) - 1)
        nxt += list(range(start + 1, end + 1)) + [start]
        start = end + 1
elif kind == "self":
    nxt = list(range(1, n + 1))
elif kind == "chain":
    nxt = [max(1, i - 1) for i in range(1, n + 1)]
elif kind == "twochains":
    nxt = [1 if i == 1 else (1 if i == 2 else i - 2) for i in range(1, n + 1)]
elif kind == "rho":
    nxt = list(range(2, n + 1)) + [n // 2 + 1]
else:
    nxt = [1] + [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
print(n, q)
print(*nxt)
for i in range(q):
    if kind in ("chain", "twochains", "rho") and i % 4 != 3:
        a = rng.randint(max(1, n - 20), n)
        b = rng.randint(max(1, n - 20), n)
    elif kind == "cycle" and i % 3:
        a = rng.randint(1, n)
        b = a % n + 1
    else:
        a, b = rng.randint(1, n), rng.randint(1, n)
    print(a, b)
