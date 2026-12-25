import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind in ("wide", "zigzag", "rich", "random"):
    n = min(n, 48000)
U, D = rng.randint(0, 4), rng.randint(0, 4)
if kind == "tiny":
    h = arr(n, 1, 6); w = arr(n, 1, 12)
elif kind == "same":
    h = [5] * n; w = arr(n, 1, 9)
elif kind == "free":
    U, D = 0, rng.randint(1, 5); h = arr(n, 1, 9); w = arr(n, 1, 9)
elif kind == "up":
    h = sorted(arr(n, 1, 20)); w = arr(n, 1, 15)
elif kind == "down":
    h = sorted(arr(n, 1, 20), reverse=True); w = arr(n, 1, 15)
elif kind == "two":
    h = [rng.choice((2, 9)) for _ in range(n)]; w = arr(n, 1, 20); U, D = rng.randint(1, 3), rng.randint(1, 3)
elif kind == "wide":
    U, D = 1000, 1000; h = arr(n, 1, 10**6); w = arr(n, 1, 10**9)
elif kind == "rich":
    U, D = 0, 0; h = arr(n, 1, 10**6); w = [10**9] * n
elif kind == "zigzag":
    U, D = 1, 700; h = [rng.randint(1, 100) if i % 2 else rng.randint(900000, 10**6) for i in range(n)]; w = arr(n, 10**8, 10**9)
else:
    U, D = rng.randint(1, 1000), rng.randint(1, 1000); h = arr(n, 1, 10**6); w = arr(n, 1, 10**9)
print(n, U, D)
print(*h)
print(*w)
