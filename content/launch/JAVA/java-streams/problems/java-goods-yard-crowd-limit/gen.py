import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = n > 100
m = 10**9 if big else 9
if kind == "mix":
    a = arr(n, -m, m)
    cap = rng.randint(0, 3 * m)
elif kind == "never":
    a = arr(n, -m, m)
    cap = 10**14 if big else 1000
elif kind == "up":
    a = arr(n, 0, m)
    cap = sum(a) // 2
elif kind == "last":
    a = arr(n, 1, m)
    cap = sum(a) - 1
elif kind == "full":
    a = [m] * n
    cap = 10**14 if big else sum(a)
elif kind == "down":
    a = arr(n, -m, 0)
    cap = 0
elif kind == "dip":
    a = [(-m if i % 3 == 0 else m // 2) for i in range(n)]
    cap = m if rng.random() < 0.5 else 10**14
else:
    a = arr(n, -2, 2)
    cap = rng.randint(0, 3)
print(n, cap)
print(" ".join(map(str, a)))
