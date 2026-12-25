import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "small":
    x = rng.choice([1, 3, 7, 5])
    a = [rng.choice([0, 0, 1, 2, 4, 3, 6, 8, 9]) for _ in range(n)]
elif kind == "rare":
    x = 7
    a = [rng.choice([0, 1, 1, 2]) for _ in range(n)]
    for _ in range(max(1, n // (5 if n <= 50 else 2000))):
        a[rng.randrange(n)] |= 4
elif kind == "many":
    x = 2**30 - 1
    a = [1 << rng.randrange(30) for _ in range(n)]
elif kind == "drift":
    x = 3
    a = [0] * n
    i = 0
    gap = max(2, n // (4 if n <= 50 else 40))
    size = gap * 3
    while i < n:
        a[i] = 1
        j = i + max(1, size // 3)
        if j < n:
            a[j] = 2
        i = j + size
        size = max(1, size - rng.randint(0, gap))
elif kind == "never":
    x = 9
    a = [rng.choice([0, 1, 2, 4]) for _ in range(n)]
else:
    x = rng.randint(1, 2**30 - 1)
    a = [rng.randint(0, 2**30 - 1) & rng.randint(0, 2**30 - 1) for _ in range(n)]
print(n, q, x)
print(*a)
for _ in range(q):
    if kind in ("rare", "many", "drift") and n > 100 and rng.random() < 0.8:
        l = rng.randint(1, n // 10)
        r = rng.randint(n - n // 10, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(1, n)
    print(min(l, r), max(l, r))
