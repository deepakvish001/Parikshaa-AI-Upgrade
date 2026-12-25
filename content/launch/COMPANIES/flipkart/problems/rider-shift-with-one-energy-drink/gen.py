import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = n > 50000
if kind == "big" and big:
    w = [9] * n
    v = arr(n, 90000, 99999)
    E = rng.randint(2, 4) * 9
    B = E * 2
elif kind == "big":
    w = [10**9] * n
    v = arr(n, 9 * 10**8, 10**9)
    E = rng.randint(2, 4) * 10**9
    B = E * 2
elif kind == "wide":
    w = arr(n, 1, 9 if big else 10**9)
    v = arr(n, 1, 99999 if big else 10**9)
    E = 10**14
    B = 10**14
elif kind == "half":
    w = arr(n, 1, 3)
    v = arr(n, 1, 99999 if big else 10**9)
    E = max(1, sum(w) // 3)
    B = max(E, sum(w) // 2 + 1)
elif kind == "unit":
    w = [1] * n
    v = arr(n, 1, 9)
    E = rng.randint(1, 3)
    B = E + rng.randint(1, 4)
elif kind == "same":
    w = arr(n, 1, 4)
    v = arr(n, 1, 20)
    E = rng.randint(2, 6)
    B = E
elif kind == "heavy":
    E = rng.randint(3, 6)
    B = E + rng.randint(1, 5)
    w = arr(n, 1, B + 4)
    v = arr(n, 1, 30)
elif kind == "flat":
    w = arr(n, 1, 3)
    v = [5] * n
    E = rng.randint(1, 4)
    B = E * 3
else:
    w = arr(n, 1, 5)
    v = arr(n, 1, 50)
    E = rng.randint(1, 8)
    B = E + rng.randint(0, 8)
print(n, E, B)
print(*w)
print(*v)
