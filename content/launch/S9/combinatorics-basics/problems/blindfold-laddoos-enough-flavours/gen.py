import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind == "small":
    a = arr(n, 1, 4)
elif kind == "equal":
    a = [rng.randint(1, 5)] * n
elif kind == "ones":
    a = [1] * n
elif kind == "one_huge":
    a = [1] * n
    a[rng.randrange(n)] = 6 if n <= 8 else 10**9
elif kind == "max":
    a = [10**9] * n
elif kind == "big":
    a = arr(n, 10**8, 10**9)
elif kind == "up":
    a = sorted(arr(n, 1, 6 if n <= 8 else 10**9))
elif kind == "mixed":
    a = [rng.choice([1, 2, 3, 10**9, rng.randint(1, 1000)]) for _ in range(n)]
else:
    a = arr(n, 1, 6 if n <= 8 else 10**9)
print(n, q)
print(*a)
top = max(a)
for _ in range(q):
    if kind == "big" or kind == "max":
        print(rng.randint(1, n), rng.randint(10**8, 10**9))
    elif n <= 8:
        print(rng.randint(1, n), rng.randint(1, top + 1))
    else:
        t = rng.choice([1, n, rng.randint(1, n), max(1, n // 2)])
        r = rng.choice([1, 2, 3, top, rng.randint(1, top), a[rng.randrange(n)]])
        print(t, min(r, 10**9))
