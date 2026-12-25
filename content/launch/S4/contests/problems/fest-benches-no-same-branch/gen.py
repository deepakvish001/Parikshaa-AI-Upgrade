import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
k = rng.randint(1, max(1, n))
V = 10**9
if kind == "random":
    a = arr(n, 1, max(1, n // 2))
elif kind == "two":
    a = arr(n, 1, 2)
    k = rng.randint(1, 3)
elif kind == "distinct":
    a = rng.sample(range(1, 10 * n + 2), n)
    k = rng.randint(1, max(1, n // 2))
elif kind == "same":
    a = [7] * n
elif kind == "k_one":
    a = arr(n, 1, 3)
    k = 1
elif kind == "k_two":
    a = arr(n, 1, 4)
    k = 2
elif kind == "heavy":
    h = max(1, (n + 1) // 2 + rng.randint(-1, 1))
    a = [V] * h + [rng.randint(1, n) for _ in range(n - h)]
    rng.shuffle(a)
    k = rng.randint(2, 4)
elif kind == "tight":
    k = rng.randint(2, 4)
    g = max(1, n // k)
    a = []
    for c in range(1, k + 1):
        a += [c] * g
    a = (a + [k + 1] * n)[:n]
    rng.shuffle(a)
elif kind == "late":
    half = n // 2
    a = list(range(1, half + 1)) + [V] * (n - half)
    k = 2
elif kind == "wide":
    k = n
    a = [rng.choice([V, V - 1, 1, 2, rng.randint(1, V)]) for _ in range(n)]
elif kind == "spread":
    a = [rng.randint(1, V) for _ in range(n)]
    k = 100000
elif kind == "sorted":
    a = sorted(arr(n, 1, 20))
    k = rng.randint(2, 30)
elif kind == "multiple":
    a = [1 + i % 1000 for i in range(n)]
    k = 1000
print(n, k)
print(*a)
