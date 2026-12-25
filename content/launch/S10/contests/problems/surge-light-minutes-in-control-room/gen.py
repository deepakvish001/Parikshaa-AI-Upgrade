import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, A[2])
    w = rng.randint(1, A[3])
    k = rng.randint(1, min(n, A[4]))
    t = sorted(rng.randint(0, A[5]) for _ in range(n))
elif kind == "large":
    n = 75000
    w = A[2]
    k = A[3]
    t = sorted(rng.randint(0, A[4]) for _ in range(n))
elif kind == "bursts":
    n = 75000
    k = A[2]
    w = A[3]
    t = []
    at = rng.randint(0, 5)
    while len(t) < n:
        t += [at] * rng.randint(max(1, k - 2), k + 2)
        at += rng.choice([w - 1, w, w + 1, 1])
    t = sorted(t[:n])
elif kind == "far":
    n = 75000
    w = 10**9
    k = A[2]
    t = sorted([rng.randint(0, 3) for _ in range(n // 2)] + [10**9 - rng.randint(0, 3) for _ in range(n - n // 2)])
else:
    n = 75000
    w = 10**9
    k = 1
    t = [10**9] * (n - 1)
    t = [0] + t
print(n, w, k)
print(*t)
