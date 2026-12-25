import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind, n, T = A[1], A[2], A[3]
if kind == "ones":
    a = [1] * n
elif kind == "dup":
    a = [rng.choice([1, 2, 3]) for _ in range(n)]
elif kind == "small":
    a = arr(n, 1, max(1, T // 3))
elif kind == "over":
    a = arr(n, max(1, T - 2), T + 3)
elif kind == "distinct":
    a = perm(n)
elif kind == "primes":
    a = [rng.choice([2, 3, 5, 7, 11, 13]) for _ in range(n)]
elif kind == "same":
    a = [rng.randint(1, T)] * n
else:
    a = arr(n, 1, T)
flashes = [0] * (T + 1)
count = {}
for x in a:
    count[x] = count.get(x, 0) + 1
for d, c in count.items():
    if d <= T:
        flashes[d::d] = [v + c for v in flashes[d::d]]
roll = rng.random()
if roll < 0.6:
    k = flashes[rng.randint(1, T)]
elif roll < 0.7:
    k = 0
elif roll < 0.85:
    k = flashes[T]
else:
    k = rng.randint(0, n)
print(n, T, min(k, n))
print(*a)
