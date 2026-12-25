import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
m = rng.randint(1, max(1, 2 * n)) if n < 100 else 30000
q = 8 if n < 100 else 30000
notes = []
order = list(range(1, n + 1))
rng.shuffle(order)
for j in range(m):
    if kind == "chain" and j < n - 1:
        u, v = order[j], order[j + 1]
    elif kind == "star" and j < n - 1:
        u, v = order[0], order[j + 1]
    elif kind == "double":
        # merge groups of equal size, level by level: the deepest forest that union by size allows
        level = 1
        k = j
        while k >= n // (2 * level) and level * 2 < n:
            k -= n // (2 * level)
            level *= 2
        u = 2 * level * k + level
        v = u + level
        if v > n or u > n:
            u, v = rng.sample(range(1, n + 1), 2)
    else:
        u, v = rng.sample(range(1, n + 1), 2)
    notes.append((u, v, rng.choice("SO")))
print(n, len(notes), q)
for u, v, t in notes:
    print(u, v, t)
for i in range(q):
    if kind == "star" or (kind == "chain" and i % 2):
        print(rng.randint(1, n), rng.randint(1, n))
    elif kind == "chain":
        k = rng.randint(0, min(3, n - 1))
        print(order[k], order[-1 - k])
    elif kind == "double" and i % 2:
        print(rng.randint(1, max(1, n // 2)), rng.randint(1, max(1, n // 2)))
    else:
        print(rng.randint(1, n), rng.randint(1, n))
