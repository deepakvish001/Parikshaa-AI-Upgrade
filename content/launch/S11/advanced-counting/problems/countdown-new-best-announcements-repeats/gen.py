import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
if kind == "rand":
    r = arr(n, 1, max(1, n // 2))
elif kind == "distinct":
    r = rng.sample(range(1, 10**9), n)
elif kind == "same":
    r = [rng.randint(1, 10**9)] * n
elif kind == "two":
    r = [rng.choice([5, 9]) for _ in range(n)]
elif kind == "few":
    r = [rng.choice([2, 7, 8, 100]) for _ in range(n)]
elif kind == "pairs":
    r = [10**9 - i // 2 for i in range(n)]
    rng.shuffle(r)
elif kind == "onetop":
    r = [10**9] + [3] * (n - 1)
elif kind == "up":
    r = list(range(1, n + 1))
elif kind == "big":
    r = arr(n, 1, 10**9)
else:
    r = [rng.randint(1, 40) for _ in range(n)]
print(n, k)
print(*r)
