import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "tiny":
    c = rng.randint(1, 30)
    p = arr(n, 1, 6)
elif kind == "equal":
    v = rng.randint(1, 4)
    c = v * rng.randint(1, 9)
    p = [v] * n
elif kind == "free":
    c = 10**11
    p = arr(n, 1, 8)
elif kind == "rising":
    c = rng.randint(5, 60)
    p = sorted(arr(n, 1, 12))
elif kind == "falling":
    c = 10**11
    p = sorted(arr(n, 1, 10**6), reverse=True)
elif kind == "doubling":
    c = rng.choice([31, 64, 1000])
    p = [1, 1, 2, 4, 8, 16, 32, 64][: rng.randint(1, 8)]
    p = (p * n)[:n]
elif kind == "nothing":
    c = 1
    p = arr(n, 1, 10**6)
elif kind == "ones":
    c = 10**11
    p = [1] * n
elif kind == "huge":
    c = 10**11
    p = [10**6] * n
elif kind == "cascade":
    c = 10**11
    p = [10**6]
    value = 10**6
    step = max(1, value // n)
    for i in range(n - 2):
        value -= step
        p.append(max(1, value))
    p.append(10**6)
    p = p[:n]
else:
    c = rng.randint(10**6, 10**8)
    p = arr(n, 1, 10**6)
print(n, c)
print(*p)
