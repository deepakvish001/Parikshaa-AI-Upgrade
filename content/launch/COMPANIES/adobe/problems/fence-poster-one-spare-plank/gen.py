import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
B = 10**9
spare = rng.randint(1, 9)
if kind == "random":
    h = arr(n, 1, 9)
elif kind == "two":
    h = [rng.choice([2, 7]) for _ in range(n)]
    spare = rng.choice([1, 2, 4, 7, 9])
elif kind == "equal":
    h = [5] * n
    spare = rng.choice([1, 5, 9])
elif kind == "up":
    h = sorted(arr(n, 1, 20))
elif kind == "down":
    h = sorted(arr(n, 1, 20), reverse=True)
elif kind == "holes":
    h = arr(n, 6, 9)
    for _ in range(3):
        h[rng.randrange(n)] = rng.randint(1, 2)
    spare = rng.randint(3, 9)
elif kind == "huge":
    h = arr(n, B - 1000, B)
    spare = B
elif kind == "comb":
    h = [B if i % 2 else 1 for i in range(n)]
    spare = B
elif kind == "flat":
    h = [B] * n
    spare = 1
elif kind == "mount":
    h = [min(i, n - 1 - i) + 1 for i in range(n)]
    spare = n // 4 + 1
elif kind == "wide":
    h = arr(n, 1, B)
    spare = rng.randint(1, B)
elif kind == "gaps":
    h = [B] * n
    for i in range(n // 3, n, n // 3):
        h[i] = 1
    spare = B - 7
else:
    h = list(range(1, n + 1))
    spare = n
print(n, spare)
print(*h)
