import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "tiny":
    a = arr(n, 1, 3)
elif kind == "flat":
    a = [rng.choice([1, 5, 10**6])] * n
elif kind == "spikes":
    a = [rng.randint(900000, 10**6) if rng.random() < 0.1 else rng.randint(1, 30) for _ in range(n)]
elif kind == "geo":
    a = [min(10**6, 2 ** (i % 20)) for i in range(n)]
    if rng.random() < 0.5:
        a.reverse()
elif kind == "valley":
    a = [abs(i - n // 2) * 1000 + rng.randint(1, 9) for i in range(n)]
    a = [min(10**6, v) for v in a]
elif kind == "big":
    a = arr(n, 999000, 10**6)
else:
    a = arr(n, 1, 1000)
mode = A[3] if len(A) > 3 else "rand"
m = {"one": 1, "two": min(2, n), "half": max(1, n // 2), "near": max(1, n - rng.randint(0, 3)), "few": rng.randint(1, max(1, min(n, 12))), "rand": rng.randint(1, n)}[mode]
print(n, m)
print(*a)
