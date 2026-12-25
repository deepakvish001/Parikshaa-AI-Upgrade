import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**9
if kind == "random":
    k = rng.randint(1, n)
    m = rng.randint(0, k)
    h = arr(n, 1, 30)
    y = [rng.choice("SJ") for _ in range(n)]
elif kind == "few":
    k = rng.randint(min(2, n), max(2, n // 2)) if n > 1 else 1
    m = min(k, rng.randint(1, 3))
    h = arr(n, 1, 100)
    y = ["J"] * n
    for i in rng.sample(range(n), min(n, m + rng.randint(0, 2))):
        y[i] = "S"
elif kind == "equal":
    k = rng.randint(1, n)
    m = rng.randint(0, k)
    h = arr(n, 4, 5)
    y = [rng.choice("SJ") for _ in range(n)]
elif kind == "none":
    k = max(1, n // 2)
    m = max(1, k // 2)
    h = arr(n, 1, 50)
    y = ["J"] * n
    for i in rng.sample(range(n), min(n, m - 1)):
        y[i] = "S"
elif kind == "nojunior":
    k = rng.randint(1, n)
    m = 0
    h = arr(n, 1, top)
    y = [rng.choice("SJ") for _ in range(n)]
elif kind == "ends":
    k = n // 2
    m = 2
    h = arr(n, 2, top - 1)
    y = ["J"] * n
    y[0] = y[1] = "S"
    h[0], h[1] = 1, top
elif kind == "half":
    k = n // 2
    m = k // 3
    h = arr(n, 1, top)
    y = [rng.choice("SJJ") for _ in range(n)]
elif kind == "sorted":
    k = n // 2
    m = n // 10
    h = sorted(arr(n, 1, top))
    y = ["J"] * (n - n // 5) + ["S"] * (n // 5)
else:
    k = n
    m = n // 3
    h = arr(n, 1, top)
    y = [rng.choice("SJ") for _ in range(n)]
print(n, k, m)
print(*h)
print("".join(y))
