import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    d = rng.randint(0, 6)
    w = arr(n, 1, 12)
elif kind == "two":
    d = rng.choice([0, 1])
    w = [rng.choice([5, 9]) for _ in range(n)]
elif kind == "equal":
    d = rng.randint(0, 2)
    w = [4] * n
elif kind == "spiky":
    d = rng.randint(0, 3)
    w = [rng.choice([1, 20]) if rng.random() < 0.25 else rng.randint(9, 11) for _ in range(n)]
elif kind == "sorted":
    d = rng.randint(0, 8)
    w = sorted(arr(n, 1, 30))
    if rng.random() < 0.5:
        w.reverse()
elif kind == "zero":
    d = 0
    w = arr(n, 1, 3)
elif kind == "wide":
    d = rng.randint(0, 10**9)
    w = arr(n, 1, 10**9)
elif kind == "all":
    d = 10**9
    w = arr(n, 1, 10**9)
elif kind == "needles":
    d = 10
    w = [rng.randint(500, 510) for _ in range(n)]
    for i in range(0, n, rng.randint(5000, 20000)):
        w[i] = rng.choice([1, 10**9])
elif kind == "almost":
    d = 10**5
    w = [10**8 + i for i in range(n)]
elif kind == "flat":
    d = 0
    w = [7] * n
    w[n // 2] = 10**9
else:
    d = 3
    w = [rng.randint(1, 4) for _ in range(n)]
print(n, d)
print(*w)
