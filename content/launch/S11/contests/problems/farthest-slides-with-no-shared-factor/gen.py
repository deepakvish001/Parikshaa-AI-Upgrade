import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
a = []
if kind == "random":
    a = arr(n, 1, 100000)
elif kind == "small":
    a = arr(n, 1, 12)
elif kind == "even":
    a = [2 * rng.randint(1, 50000) for _ in range(n)]
elif kind == "fewodd":
    a = [2 * rng.randint(1, 50000) for _ in range(n)]
    for _ in range(3):
        a[rng.randrange(n)] = 2 * rng.randint(1, 4000) + 1
elif kind == "planted":
    a = [2 * rng.randint(1, 50000) for _ in range(n)]
    i = n // 3
    j = min(n - 1, i + n // 2)
    a[i] = 99991
    a[j] = 99989
elif kind == "rich":
    pool = [30030, 60060, 90090, 39270, 43890, 46410, 51870, 53130]
    a = [rng.choice(pool) for _ in range(n)]
    for k in range(max(1, n // 50)):
        a[rng.randrange(n)] = rng.choice([17, 19, 23, 29, 31, 97, 1])
elif kind == "mixed":
    a = [rng.choice([6, 10, 15, 35, 14, 21, 30, 42, 70, 105]) for _ in range(n)]
elif kind == "primes":
    a = [rng.choice([2, 3, 5, 7, 11, 13]) for _ in range(n)]
elif kind == "same":
    a = [rng.randint(2, 100000)] * n
elif kind == "blocks":
    a = [6 * rng.randint(1, 16000) for _ in range(n)]
    a[n // 2] = 1
else:
    a = [rng.choice([2, 4, 8, 3, 9]) for _ in range(n)]
    a[0] = a[-1] = 6
print(n)
print(*a)
