import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
d = rng.randint(1, max(1, n // 3))
if kind == "two":
    c = [rng.choice([1, 2]) for _ in range(n)]
    pick = lambda: rng.choice([(1, 2), (2, 1)])
    d = rng.choice([1, n // 2 or 1, n])
elif kind == "heavy":
    half = n // 2
    c = [1] * half + list(range(2, n - half + 2))
    rng.shuffle(c)
    pick = lambda: rng.choice([(1, rng.randint(2, n - half + 1)), (rng.randint(2, n - half + 1), 1)])
elif kind == "blocks":
    half = n // 2
    c = [1] * half + [2] * (n - half)
    d = n if rng.random() < 0.5 else max(1, n // 4)
    pick = lambda: (1, 2)
elif kind == "groups":
    k = max(2, int((2 * q) ** 0.5))
    c = [1 + i % k for i in range(n)]
    rng.shuffle(c)
    pick = lambda: tuple(rng.sample(range(1, k + 1), 2))
elif kind == "missing":
    c = arr(n, 1, 3)
    pick = lambda: tuple(rng.sample(range(1, 7), 2))
elif kind == "far":
    c = arr(n, 99990, 100000)
    d = n
    pick = lambda: tuple(rng.sample(range(99990, 100001), 2))
else:
    k = max(2, rng.randint(2, max(2, n // 3)))
    c = arr(n, 1, k)
    pick = lambda: tuple(rng.sample(range(1, k + 1), 2))
print(n, q, d)
print(*c)
for _ in range(q):
    print(*pick())
