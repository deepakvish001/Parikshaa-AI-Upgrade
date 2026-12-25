import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
if kind == "random":
    a = [rng.randrange(1, k + 1) for _ in range(n)]
elif kind == "same":
    a = [rng.randrange(1, 10**6 + 1)] * n
elif kind == "distinct":
    a = rng.sample(range(1, 10**6 + 1), n)
elif kind == "block":
    half = n // 2
    a = [10**6] * half + rng.sample(range(1, 10**6), n - half)
elif kind == "tail":
    half = n // 2
    a = rng.sample(range(1, 10**6), n - half) + [10**6] * half
    a[0] = 10**6
elif kind == "middle":
    third = n // 3
    fresh = rng.sample(range(1, 10**6), n - third)
    a = fresh[:third] + [10**6] * third + fresh[third:]
elif kind == "pairs":
    half = n // 2
    fresh = rng.sample(range(1, 10**6 + 1), half + 1)
    a = (fresh[:half] + fresh[:half] + fresh)[:n]
    if k == 1:
        a = sorted(a)
    else:
        rng.shuffle(a)
else:
    a = [1 + i % 2 for i in range(n)]
    if k > 2:
        for _ in range(n // 5):
            a[rng.randrange(n)] = rng.randrange(1, k + 1)
print(n)
print(*a)
