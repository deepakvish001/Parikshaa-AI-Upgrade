import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "equal":
    a = [10**9] * n
elif kind == "ends":
    a = [rng.choice([0, 10**9]) for _ in range(n)]
elif kind == "big":
    a = arr(n, 10**9 - 1000, 10**9)
elif kind == "tiny":
    a = arr(n, 0, 3)
elif kind == "down":
    a = sorted(arr(n, 0, 10**9), reverse=True)
elif kind == "up":
    a = sorted(arr(n, 0, 100))
elif kind == "mod":
    a = [rng.choice([998244352, 998244353, 998244354, 1]) for _ in range(n)]
else:
    a = arr(n, 0, 10**9)
print(n)
print(*a)
