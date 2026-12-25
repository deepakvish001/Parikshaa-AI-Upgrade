import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
if kind == "rand":
    s = [rng.randint(1, max(2, n // 2)) for _ in range(n)]
    k = rng.randint(1, n)
elif kind == "same":
    s = [rng.randint(1, big)] * n
    k = rng.randint(1, n)
elif kind == "differ":
    s = rng.sample(range(1, big), n)
    k = max(1, n // 2)
elif kind == "equal_counts":
    size = rng.choice([2, 3])
    s = [1 + i // size for i in range(n)]
    rng.shuffle(s)
    k = rng.randint(1, n)
elif kind == "one":
    s = [rng.randint(1, 4) for _ in range(n)]
    k = 1
elif kind == "full":
    s = [rng.randint(1, max(2, n // 3)) for _ in range(n)]
    k = n
elif kind == "many_counts":
    s = []
    size = 1
    while len(s) < n:
        take = min(size, n - len(s))
        s += [size * 17] * take
        size += 1
    rng.shuffle(s)
    k = rng.randint(1, max(1, n // 20))
elif kind == "one_big":
    s = [7] * (n // 2) + rng.sample(range(8, big), n - n // 2)
    rng.shuffle(s)
    k = max(1, n // 3)
else:
    s = [rng.randint(1, big) if rng.random() < 0.5 else rng.randint(1, 100) for _ in range(n)]
    k = rng.randint(1, n)
print(n, k)
print(*s)
