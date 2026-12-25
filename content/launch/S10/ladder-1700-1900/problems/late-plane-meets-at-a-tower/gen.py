import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
q = n
if kind in ("chain", "alone"):
    nx = [min(i + 1, n) for i in range(1, n + 1)]
elif kind == "ring":
    nx = [i % n + 1 for i in range(1, n + 1)]
elif kind == "two":
    h = max(1, n // 2)
    nx = [i % h + 1 for i in range(1, h + 1)] + [h + (i - h) % (n - h) + 1 for i in range(h + 1, n + 1)]
elif kind == "lasso":
    s = max(1, n // 3)
    nx = [i + 1 for i in range(1, n)] + [n - s + 1]
elif kind == "self":
    nx = [rng.randint(1, i) for i in range(1, n + 1)]
else:
    nx = [rng.randint(1, n) for _ in range(n)]
name = list(range(1, n + 1))
rng.shuffle(name)
out = [0] * n
for i in range(n):
    out[name[i] - 1] = name[nx[i] - 1]
print(n, q)
print(*out)
for _ in range(q):
    i, j = rng.randrange(n), rng.randrange(n)
    w = rng.choice([0, 1, rng.randint(0, 2 * n), rng.randint(0, 10**9), 10**9])
    if kind == "chain":
        i = rng.randrange(max(1, n // 10))
        j = rng.randrange(n - max(1, n // 10), n)
        w = rng.choice([0, 1, rng.randint(0, 50), 10**9])
    elif rng.random() < 0.4:
        j = i
        for _ in range(rng.randint(0, 6)):
            j = nx[j] - 1
        if rng.random() < 0.5:
            i, j = j, i
    print(name[i], name[j], w)
