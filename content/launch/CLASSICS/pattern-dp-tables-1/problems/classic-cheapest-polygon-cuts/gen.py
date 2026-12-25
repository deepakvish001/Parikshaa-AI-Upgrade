import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, v = A[1], A[2], A[3]
w = arr(n, 1, v)
if kind == "flat":
    w = [v] * n
elif kind == "two":
    w = [rng.choice([1, v]) for _ in range(n)]
elif kind == "rising":
    w = sorted(w)
elif kind == "falling":
    w = sorted(w, reverse=True)
elif kind == "zigzag":
    w = [rng.randint(1, 5) if i % 2 else v - rng.randint(0, 5) for i in range(n)]
elif kind == "near":
    w = arr(n, v - v // 100 - 1, v)
elif kind == "trap":
    low = rng.randint(v // 20 + 1, v // 10 + 1)
    w = [low + rng.randint(0, low // 8) for _ in range(n)]
    for i in rng.sample(range(n), max(1, n // 3)):
        w[i] = v - rng.randint(0, v // 20)
elif kind == "one":
    w = arr(n, v // 2 + 1, v)
    w[rng.randrange(n)] = 1
print(n)
print(*w)
