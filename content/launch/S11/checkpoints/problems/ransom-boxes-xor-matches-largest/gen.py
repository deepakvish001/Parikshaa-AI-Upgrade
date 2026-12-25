import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, v, kind = A[1], A[2], A[3]
if kind == "random":
    a = [rng.randint(0, v) for _ in range(n)]
elif kind == "bits":
    a = [rng.choice((0, 1, 2, 3, 4, 7, 8)) for _ in range(n)]
elif kind == "equal":
    a = [v] * n
elif kind == "two":
    a = [rng.choice((v, v // 2)) for _ in range(n)]
elif kind == "up":
    a = sorted(rng.randint(0, v) for _ in range(n))
elif kind == "down":
    a = sorted((rng.randint(0, v) for _ in range(n)), reverse=True)
elif kind == "zero":
    a = [0] * n
elif kind == "pairs":
    a = []
    while len(a) < n:
        x = rng.randint(0, v)
        a += [x, x]
    a = a[:n]
elif kind == "peaks":
    a = [v if i % 50 == 25 else rng.randint(0, 3) for i in range(n)]
elif kind == "mount":
    a = [min(i, n - 1 - i) % (v + 1) for i in range(n)]
elif kind == "ramp":
    a = [i + 1 for i in range(n)]
else:
    a = [rng.choice((0, 0, 0, 1, v)) for _ in range(n)]
print(n)
print(*a)
