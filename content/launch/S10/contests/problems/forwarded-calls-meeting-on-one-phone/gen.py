import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind, mode = A[1], A[2], A[3], A[4]
f = [0] * n
if kind == "random":
    f = [rng.randrange(n) for _ in range(n)]
elif kind == "ring":
    f = [(i + 1) % n for i in range(n)]
elif kind == "path":
    f = [max(0, i - 1) for i in range(n)]
elif kind == "star":
    f = [0] * n
elif kind == "binary":
    f = [0 if i == 0 else (i - 1) // 2 for i in range(n)]
elif kind == "deep":
    f = [0 if i == 0 else rng.randint(max(0, i - 3), i - 1) for i in range(n)]
elif kind == "tails":
    size = max(1, n // rng.randint(3, 8))
    for i in range(n):
        f[i] = (i + 1) % size if i < size else rng.randint(max(0, i - size - 2), i - 1)
elif kind == "small":
    i = 0
    while i < n:
        size = min(n - i, rng.randint(1, 3))
        for j in range(size):
            f[i + j] = i + (j + 1) % size
        extra = min(n - i - size, rng.randint(0, 5))
        for j in range(i + size, i + size + extra):
            f[j] = rng.randrange(i, j)
        i += size + extra
elif kind == "legs":
    size = min(n, rng.choice([2, 3, 4, 7]))
    legs = rng.choice([2, 5, 9])
    for i in range(n):
        if i < size:
            f[i] = (i + 1) % size
        elif i < size + legs:
            f[i] = rng.randrange(size)
        else:
            f[i] = i - legs
else:
    half = max(1, n // 2)
    f = [max(0, i - 1) if i < half else half - 1 for i in range(n)]
names = perm(n)
out = [0] * n
for i in range(n):
    out[names[i] - 1] = names[f[i]]
print(n, q)
print(*out)
depth = None
for c in range(q):
    u = rng.randrange(n)
    pick = c % 6
    if mode == "tiny":
        t = rng.randint(0, 6)
    elif mode == "huge":
        t = 10**18 - rng.randint(0, 100)
    elif mode == "mid":
        t = rng.randint(0, n + 2)
    elif pick == 0:
        t = rng.randint(0, 3)
    elif pick == 1:
        t = 10**18 - rng.randint(0, 20)
    elif pick == 2:
        t = rng.randint(2**31, 2**33)
    elif pick == 3:
        t = rng.randint(0, max(1, n.bit_length()))
    else:
        t = rng.randint(0, n + 2)
    print(names[u], t)
