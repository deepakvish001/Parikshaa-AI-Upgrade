import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
w = arr(n, 1, 9)
a = rng.randint(1, max(1, min(n, 4)))
b = rng.randint(a, min(n, a + 3))
k = rng.randint(1, n)
if kind == "random":
    k = rng.randint(max(1, n // b), min(n, n // a + 1))
elif kind == "equal":
    w = [5] * n
    k = rng.randint(max(1, n // b), min(n, n // a + 1))
elif kind == "tight":
    a = b = rng.randint(1, min(n, 4))
    k = max(1, n // a)
elif kind == "heavy":
    w = [50 if rng.random() < 0.2 else rng.randint(1, 3) for _ in range(n)]
    a = min(n, 2)
    b = min(n, 5)
    k = max(1, (n + 2) // 3)
elif kind == "tail":
    a = max(1, min(n, 3))
    b = min(n, a + 2)
    w = sorted(w, reverse=True)
    k = max(1, n // a)
elif kind == "loose":
    a = 1
    b = n
    k = rng.randint(1, n)
elif kind == "none":
    k = 1
    b = max(1, n - 1)
    a = min(a, b)
elif kind == "big":
    w = arr(n, 1, 10000)
    a = rng.randint(1, 50)
    b = a + rng.randint(0, 100)
    k = 2 * n // (a + b) + 1
elif kind == "wide":
    w = arr(n, 1, 10000)
    a = 1
    b = n
    k = rng.randint(2, 10)
elif kind == "half":
    w = arr(n, 9000, 10000)
    a = n // 10
    b = n // 2
    k = 4
elif kind == "full":
    w = [10000] * n
    a = 1
    b = n
    k = 1
elif kind == "pairs":
    w = arr(n, 1, 10000)
    a = 2
    b = 3
    k = n * 2 // 5
else:
    w = arr(n, 1, 10000)
    a = 7
    b = 7
    k = n // 7
print(n, k, a, b)
print(*w)
