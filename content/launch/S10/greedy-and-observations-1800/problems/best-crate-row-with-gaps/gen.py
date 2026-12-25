import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**9
if kind in ("small", "few", "tight"):
    g = rng.randint(1, 4)
    k = rng.randint(1, max(1, (n - 1) // g + 1))
    if kind == "tight":
        k = (n - 1) // g + 1
    elif kind == "few":
        k = min(n, rng.randint(1, (n - 1) // g + 2))
    a = arr(n, 1, 3 if kind == "few" else 9)
elif kind == "random":
    g = rng.randint(1, 20)
    k = rng.randint(1, (n - 1) // g + 1)
    a = arr(n, 1, big)
elif kind == "desc":
    g, k = 2, n // 4
    a = sorted(arr(n, 1, big), reverse=True)
elif kind == "asc":
    g, k = 2, n // 4
    a = sorted(arr(n, 1, big))
elif kind == "equal":
    g, k = 2, n // 4
    a = [7] * n
elif kind == "full":
    g, k = 1, n
    a = arr(n, 1, big)
else:
    g, k = 3, (n - 1) // 3 + 1
    a = arr(n, 1, 100)
print(n, k, g)
print(*a)
