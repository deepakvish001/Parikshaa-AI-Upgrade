import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "tiny":
    U, D = rng.randint(0, 3), rng.randint(0, 3)
    a = arr(n, 0, 8)
elif kind == "wide":
    U, D = rng.randint(0, 4), rng.randint(5, 12)
    if rng.random() < 0.5:
        U, D = D, U
    a = arr(n, 0, 30)
elif kind == "flat":
    U, D = 0, 0
    a = arr(n, 0, 20)
elif kind == "zig":
    U, D = rng.randint(0, 2), rng.randint(0, 2)
    a = [rng.randint(15, 20) if i % 2 else rng.randint(0, 5) for i in range(n)]
elif kind == "saw":
    U, D = 1, 7
    a = [(i % 7) * 3 for i in range(n)]
elif kind == "big":
    U, D = rng.randint(0, 1000), rng.randint(0, 1000)
    a = arr(n, 0, 10**9)
elif kind == "extreme":
    U, D = 0, 0
    a = [10**9 if i % 2 else 0 for i in range(n)]
elif kind == "down":
    U, D = 10**9, 0
    a = [10**9 - i * 9000 for i in range(n)]
elif kind == "loose":
    U, D = 10**9, 10**9
    a = arr(n, 0, 10**9)
else:
    U, D = rng.randint(0, 10**6), rng.randint(0, 10**7)
    a = sorted(arr(n, 0, 10**9), reverse=rng.random() < 0.5)
print(n, U, D)
print(*a)
