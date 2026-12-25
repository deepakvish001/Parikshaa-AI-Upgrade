import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
M = 10**9
if kind == "small":
    a = arr(n, 1, 5)
elif kind == "same":
    a = [rng.randint(1, M)] * n
elif kind == "up":
    a = sorted(arr(n, 1, M))
elif kind == "down":
    a = sorted(rng.sample(range(1, M + 1), n), reverse=True)
elif kind == "spike":
    a = sorted(arr(n, 1, M // 2))
    for i in range(min(k, n)):
        a[i] = M - i
elif kind == "nearly":
    a = sorted(arr(n, 1, 1000))
    for _ in range(max(1, n // 20)):
        a[rng.randrange(n)] = rng.randint(1, 1000)
elif kind == "waves":
    a = [(i % 7) * 10 + rng.randint(0, 3) for i in range(n)]
    a = [x + 1 for x in a]
else:
    a = arr(n, 1, M)
print(n, k)
print(*a)
