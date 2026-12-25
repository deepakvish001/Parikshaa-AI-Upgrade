import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, L, kind = A[1], A[2], A[3]
total = n * (n - 1) // 2
k = rng.randint(1, total)
if kind == "rand":
    a = arr(n, 0, L - 1)
elif kind == "same":
    a = [rng.randrange(L)] * n
    k = rng.choice([1, total])
elif kind == "two":
    x, y = rng.randrange(L), rng.randrange(L)
    a = [rng.choice([x, y]) for _ in range(n)]
elif kind == "cluster":
    w = max(1, L // 10)
    base = rng.randrange(L)
    a = [(base + rng.randrange(w)) % L for _ in range(n)]
    k = rng.randint(max(1, total * 2 // 3), total)
elif kind == "wrap":
    w = max(1, L // 8)
    a = [(L - w + rng.randrange(2 * w)) % L for _ in range(n)]
elif kind == "opposite":
    x = rng.randrange(L)
    a = [(x + (i % 2) * (L // 2) + rng.randint(0, 1)) % L for i in range(n)]
    k = rng.randint(max(1, total // 2), total)
elif kind == "even":
    a = [i * L // n for i in range(n)]
    rng.shuffle(a)
    k = total
elif kind == "first":
    a = arr(n, 0, L - 1)
    k = 1
elif kind == "last":
    a = arr(n, 0, L - 1)
    k = total
elif kind == "half":
    x = rng.randrange(L)
    a = [x if i < n // 2 else (x + L // 2) % L for i in range(n)]
    k = total
print(n, L, k)
print(*a)
