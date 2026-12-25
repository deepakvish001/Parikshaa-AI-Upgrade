import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
V = 8 if n <= 10 else 10**6
S = 3 if n <= 10 else 1000
a = arr(n, 0, V)
lo, hi = [], []
for i in range(n - 1):
    x, y = sorted([rng.randint(-S, S), rng.randint(-S, S)])
    lo.append(x)
    hi.append(y)
if kind == "equal":
    a = [rng.randint(0, V)] * n
elif kind == "two":
    a = [rng.choice([0, V]) for _ in range(n)]
elif kind == "rise":
    lo = [rng.randint(1, S) for _ in range(n - 1)]
    hi = [rng.randint(x, S) for x in lo]
elif kind == "fall":
    hi = [rng.randint(-S, -1) for _ in range(n - 1)]
    lo = [rng.randint(-S, x) for x in hi]
elif kind == "fixed":
    lo = [rng.randint(-S, S) for _ in range(n - 1)]
    hi = lo[:]
elif kind == "flat":
    lo = [0] * (n - 1)
    hi = [0] * (n - 1)
elif kind == "monotone":
    lo = [0] * (n - 1)
    hi = [S] * (n - 1)
    a.sort(reverse=True)
elif kind == "loose":
    lo = [-S] * (n - 1)
    hi = [S] * (n - 1)
elif kind == "zigzag":
    a = [V if i % 2 else 0 for i in range(n)]
    lo = [-1] * (n - 1)
    hi = [1] * (n - 1)
elif kind == "bigshift":
    a = [0 if i % 2 else V for i in range(n)]
    lo = [S] * (n - 1)
    hi = [S] * (n - 1)
elif kind == "spread":
    a = [i * (V // n) for i in range(n)][::-1]
    lo = [0] * (n - 1)
    hi = [1] * (n - 1)
print(n)
print(*a)
if n > 1:
    print(*lo)
    print(*hi)
