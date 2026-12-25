import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = n > 1000
d = rng.randint(2, 100000) if big else rng.randint(1, 7)
w = rng.randint(1, n)
a = arr(n, 1, 10**9 if big else 30)
if kind == 'allfit':
    d = rng.choice([1, 2, 5, 100000])
    a = [d * rng.randint(1, 10**9 // d) for _ in range(n)]
    w = n if rng.random() < 0.5 or big else rng.randint(1, n)
elif kind == 'half':
    d = 100000
    a = [50000 + d * rng.randint(0, 9999) for _ in range(n)]
    w = 100000 if big else n
elif kind == 'near':
    w = rng.randint(1, 2)
elif kind == 'few':
    d = rng.choice([3, 4, 10, 99991]) if big else rng.randint(2, 5)
    x = rng.randint(1, d - 1)
    a = [rng.choice([x, d - x]) + d * rng.randint(0, 5) for _ in range(n)]
    w = n // 2 + 1
elif kind == 'none':
    d = 99991 if big else 7
    a = [d * rng.randint(0, 9) + 1 for _ in range(n)]
elif kind == 'mixed':
    d = 1000 if big else 6
    a = [d * rng.randint(1, 50) if rng.random() < 0.5 else rng.randint(1, 10**6 if big else 30) for _ in range(n)]
elif kind == 'maxw':
    w = 100000
    d = 1
print(n, w, d)
print(*a)
