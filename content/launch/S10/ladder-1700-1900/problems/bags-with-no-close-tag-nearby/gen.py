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


n, q, kind = A[1], A[2], A[3]
if kind == "random":
    D = rng.randint(0, 5)
    w = arr(n, 1, max(5, n * 3))
elif kind == "zero":
    D = 0
    w = arr(n, 1, max(2, n // 2))
elif kind == "same":
    D = rng.randint(0, 2)
    w = [7] * n
elif kind == "apart":
    D = 1
    w = [3 * x for x in perm(n)]
elif kind == "exact":
    D = 4
    w = [1 + 4 * rng.randint(0, max(2, n // 2)) for _ in range(n)]
elif kind == "wide":
    D = rng.choice([2 * 10**9, 10**9, 1999999998])
    w = arr(n, 1, 2 * 10**9)
elif kind == "top":
    D = rng.randint(10**8, 4 * 10**8)
    w = [rng.choice([rng.randint(1, 10**8), rng.randint(19 * 10**8, 2 * 10**9)]) for _ in range(n)]
elif kind == "sorted":
    D = rng.randint(0, 3)
    w = sorted(arr(n, 1, n * 3))
else:  # rare: most bags are clear
    D = 2
    w = arr(n, 1, 2 * 10**9)
    for _ in range(max(1, n // 10)):
        i = rng.randrange(n)
        w[i] = w[rng.randrange(n)]
print(n, q, D)
print(*w)
for _ in range(q):
    if n > 1000 and rng.random() < 0.7:
        a = rng.randint(1, n)
        print(a, min(n, a + rng.choice([rng.randint(0, 20), rng.randint(0, n)])))
    else:
        print(*sorted(arr(2, 1, n)))
