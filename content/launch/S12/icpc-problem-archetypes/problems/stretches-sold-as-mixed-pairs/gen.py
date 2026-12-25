import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, mode = A[1], A[2]
if mode == "random":
    k = rng.randint(1, min(n, 5))
    c = [rng.randint(1, k) for _ in range(n)]
elif mode == "same":
    v = rng.randint(1, n)
    c = [v] * n
elif mode == "distinct":
    c = perm(n)
elif mode == "two":
    top = min(2, n)
    c = [rng.randint(1, top) for _ in range(n)]
elif mode == "heavy":
    c = [1 if rng.random() < 0.55 else rng.randint(1, n) for _ in range(n)]
elif mode == "sparse":
    c = [1 if rng.random() < 0.35 else rng.randint(1, n) for _ in range(n)]
elif mode == "ends":
    half = n // 2
    c = [1] * (half // 2) + [rng.randint(1, n) for _ in range(n - half)] + [1] * (half - half // 2)
elif mode == "alt":
    c = [1 if i % 2 == 0 else min(n, 2 + (i // 2) % 3) for i in range(n)]
elif mode == "runs":
    c = []
    while len(c) < n:
        c += [rng.randint(1, min(n, 4))] * rng.randint(1, max(1, n // 10))
    c = c[:n]
elif mode == "many":
    k = max(1, n // 6)
    c = [rng.randint(1, k) for _ in range(n)]
else:
    c = [min(n, i // 2 + 1) for i in range(n)]
print(n)
print(*c)
