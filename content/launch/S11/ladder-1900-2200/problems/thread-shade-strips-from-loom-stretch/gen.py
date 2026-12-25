import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind == "zero":
    a = [0] * n
elif kind == "same":
    a = [1048575] * n
elif kind == "tiny":
    a = arr(n, 0, 7)
elif kind == "bits":
    a = [1 << rng.randrange(20) for _ in range(n)]
elif kind == "cycle":
    a = [1 << (i % 20) for i in range(n)]
elif kind == "sparse":
    a = [1 << rng.randrange(20) if rng.random() < 0.1 else 0 for _ in range(n)]
elif kind == "rare":
    a = [(1 << 19 - i * 20 // n) if i % max(1, n // 20) == 0 else rng.choice([0, 1, 2]) for i in range(n)]
elif kind == "pairs":
    a = [(1 << rng.randrange(20)) | (1 << rng.randrange(20)) for _ in range(n)]
else:
    a = arr(n, 0, 1048575)
print(n, q)
print(*a)
for _ in range(q):
    if kind in ("cycle", "bits", "pairs") and rng.random() < 0.9:
        l = rng.randint(1, min(n, 4))
        r = rng.randint(max(l, n - 3), n)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    print(l, r)
