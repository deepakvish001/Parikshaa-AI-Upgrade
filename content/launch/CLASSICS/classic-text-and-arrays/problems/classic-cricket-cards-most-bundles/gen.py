import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "tiny":
    a = [rng.randint(0, 2) for _ in range(n)]
elif kind == "sorted":
    a = sorted(rng.randint(0, 5) for _ in range(n))
elif kind == "reversed":
    a = sorted((rng.randint(0, 10**6) for _ in range(n)), reverse=True)
elif kind == "equal":
    a = [rng.randint(0, 10**6)] * n
elif kind in ("blocks", "dups"):
    a = sorted(rng.randint(0, 10**6 if kind == "blocks" else max(1, n // 4)) for _ in range(n))
    i = 0
    while i < n:
        j = min(n, i + rng.randint(1, 6))
        part = a[i:j]
        rng.shuffle(part)
        a[i:j] = part
        i = j
elif kind == "late":
    a = sorted(rng.randint(1, 10**6) for _ in range(n))
    a[-1] = 0
elif kind == "early":
    a = sorted(rng.randint(0, 999999) for _ in range(n))
    a[0] = 10**6
elif kind == "up":
    a = list(range(n))
else:
    a = [rng.randint(0, 10**6) for _ in range(n)]
print(n)
print(*a)
