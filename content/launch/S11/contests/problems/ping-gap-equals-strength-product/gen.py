import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
root = max(1, int((n - 1) ** 0.5))
if kind == "ones":
    a = [1] * n
elif kind == "small":
    a = [rng.randint(1, 3) for _ in range(n)]
elif kind == "root":
    a = [root] * n
elif kind == "nearroot":
    a = [rng.randint(max(1, root - 2), root + 1) for _ in range(n)]
elif kind == "huge":
    a = [rng.randint(10**8, 10**9) for _ in range(n)]
elif kind == "wrap":
    a = [rng.choice([5, 858993460, 3, 65536, 7]) for _ in range(n)]
elif kind == "mixed":
    a = [rng.randint(1, max(1, 2 * root)) for _ in range(n)]
else:
    a = [rng.randint(1, 4) for _ in range(n)]
    for _ in range(n):
        x = rng.randint(1, max(1, root))
        y = rng.randint(1, max(1, (n - 1) // x))
        if x * y < n:
            i = rng.randint(0, n - 1 - x * y)
            j = i + x * y
            if rng.random() < 0.5:
                x, y = y, x
            a[i], a[j] = x, y
print(n)
print(*a)
