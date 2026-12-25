import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
a = rng.sample(range(1, top + 1), n)
b = rng.sample(range(1, top + 1), m)
if kind == "same":
    b = a[:]
elif kind == "reversed":
    b = a[::-1]
elif kind == "shuffled":
    b = a[:]
    rng.shuffle(b)
elif kind == "nearly":
    b = a[:]
    for _ in range(max(1, n // 20)):
        i, j = rng.randrange(n), rng.randrange(n)
        b[i], b[j] = b[j], b[i]
elif kind == "moved":
    cut = max(1, n // 50)
    b = a[cut:] + a[:cut]
elif kind == "blocks":
    size = max(1, int(n ** 0.5))
    b = []
    for start in range(0, n, size):
        b.extend(a[start:start + size][::-1])
elif kind == "part":
    b = [x for x in a if rng.random() < 0.6] or [a[0]]
    pool = set(a)
    while len(b) < m:
        x = rng.randint(1, top)
        if x not in pool:
            pool.add(x)
            b.insert(rng.randrange(len(b) + 1), x)
    b = b[:m]
elif kind == "apart":
    pool = rng.sample(range(1, top + 1), n + m)
    a, b = pool[:n], pool[n:]
print(len(a), len(b))
print(*a)
print(*b)
