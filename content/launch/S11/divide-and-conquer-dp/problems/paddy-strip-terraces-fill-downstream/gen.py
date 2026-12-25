import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
B = 10**9
if kind == "small":
    h = arr(n, 1, 9)
elif kind == "two":
    h = [rng.choice([1, B]) for _ in range(n)]
elif kind == "same":
    h = [B] * n
elif kind == "up":
    h = [i * (B // n) + 1 for i in range(n)]
elif kind == "down":
    h = [B - i * (B // n) for i in range(n)]
elif kind == "saw":
    m = max(2, n // (k + 1))
    h = [B - (i % m) * (B // m) for i in range(n)]
elif kind == "peaks":
    h = [B - rng.randint(0, 3) if rng.random() < 2 * k / n else rng.randint(1, 1000) for _ in range(n)]
elif kind == "first":
    h = [B] + [1] * (n - 1)
elif kind == "valley":
    h = [abs(2 * i - n) * (B // (n + 1)) + 1 for i in range(n)]
elif kind == "steps":
    h = []
    while len(h) < n:
        h += [rng.randint(1, B)] * rng.randint(1, max(1, n // 10))
    h = h[:n]
else:
    h = arr(n, 1, B)
print(n, k)
print(*h)
