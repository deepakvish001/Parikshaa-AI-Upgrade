import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind in ("big", "maxcost"):
    n = min(n, 40000)
if kind == "wide":
    n = min(n, 55000)
if kind == "tiny":
    length = arr(n, 1, 6); cost = arr(n - 1, 1, 9); K = rng.randint(max(length), max(length) + 12)
elif kind == "tight":
    length = arr(n, 1, 6); cost = arr(n - 1, 1, 9); K = max(length)
elif kind == "never":
    length = arr(n, 1, 9); cost = arr(n - 1, 1, 9); K = max(length) - 1 or 1
elif kind == "equal":
    length = [3] * n; cost = [rng.randint(1, 3) for _ in range(n - 1)]; K = 9
elif kind == "falling":
    length = arr(n, 1, 3); cost = [n - i for i in range(n - 1)]; K = 2 * n
elif kind == "rising":
    length = [1] * n; cost = [i + 1 for i in range(n - 1)]; K = n // 2 + 1
elif kind == "wide":
    length = [rng.randint(1, 1000) for _ in range(n)]; K = sum(length) - 1; cost = arr(n - 1, 1, 10**9)
elif kind == "big":
    length = arr(n, 10**8, 10**9); K = rng.randint(2, 50) * 10**9; cost = arr(n - 1, 10**8, 10**9)
elif kind == "maxcost":
    length = [10**9] * n; cost = [10**9] * (n - 1); K = 10**9
else:
    length = arr(n, 1, 100); cost = arr(n - 1, 1, 10**6); K = rng.randint(100, 5000)
print(n, K)
print(*length)
if n > 1:
    print(*cost)
