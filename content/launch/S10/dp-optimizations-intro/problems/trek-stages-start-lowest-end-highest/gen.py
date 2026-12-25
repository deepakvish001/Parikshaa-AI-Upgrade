import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
n = A[2]
if kind == "tiny":
    h = arr(n, 1, 3)
elif kind == "rand":
    h = arr(n, 1, 10**6 if n > 100 else 20)
elif kind == "same":
    h = [rng.randint(1, 10**6)] * n
elif kind == "up":
    h = sorted(arr(n, 1, 10**6))
elif kind == "down":
    h = sorted(arr(n, 1, 10**6), reverse=True)
elif kind == "drift":
    h = []
    for i in range(n):
        h.append(max(1, min(10**6, i // 3 + rng.randint(0, 6))))
elif kind == "saw":
    p = rng.randint(2, 7) if n < 100 else rng.randint(100, 1000)
    h = [1 + i % p for i in range(n)]
elif kind == "bigdrift":
    h = [max(1, min(10**6, i * 9 + rng.randint(0, 2000))) for i in range(n)]
elif kind == "wall":
    h = sorted(arr(n, 2, 10**5))
    for i in range(0, n, max(2, n // 6)):
        h[i] = 10**6 - i % 7
elif kind == "pit":
    h = sorted(arr(n, 10, 10**6))
    for i in range(1, n, max(2, n // 6)):
        h[i] = 1
elif kind == "vee":
    h = [abs(n // 2 - i) + 1 for i in range(n)]
else:
    h = arr(n, 1, 2)
print(n)
print(*h)
