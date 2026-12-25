import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
hi = 8 if n <= 20 else 10**9
if kind == "random":
    a = arr(n, 1, hi)
elif kind == "sorted":
    a = sorted(arr(n, 1, hi))
elif kind == "reversed":
    a = sorted(arr(n, 1, hi), reverse=True)
elif kind == "equal":
    a = [rng.randint(1, hi)] * n
elif kind == "two":
    a = [rng.choice([1, 2]) for _ in range(n)]
elif kind == "bump":
    a = sorted(arr(n, 1, hi))
    for _ in range(rng.randint(1, 2)):
        a[rng.randrange(n)] = rng.randint(1, hi)
elif kind == "halves":
    k = n // 2
    a = sorted(arr(k, 1, hi)) + sorted(arr(n - k, 1, hi))
elif kind == "middle":
    k = n // 3
    s = sorted(arr(n - k, 1, hi))
    a = s[:k] + arr(k, 1, hi) + s[k:]
else:
    k = n // 2
    a = [10**9 - k + i for i in range(k)] + list(range(1, n - k + 1))
print(n)
print(*a)
