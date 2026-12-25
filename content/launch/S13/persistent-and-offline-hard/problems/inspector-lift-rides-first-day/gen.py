import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
name = list(range(1, n + 1))
pairs = []
if kind == "line":
    order = list(range(1, n))
    rng.shuffle(order)
    pairs = [(i, i + 1) for i in order]
elif kind == "zigzag":
    # two groups that alternate: odd caves and even caves, joined very late or never
    pairs = [(i, i + 2) for i in range(1, n - 1)]
    rng.shuffle(pairs)
    pairs = pairs[:max(1, m - 1)]
    if rng.random() < 0.7:
        pairs.append((1, 2))
elif kind == "star":
    order = list(range(2, n + 1))
    rng.shuffle(order)
    pairs = [(1, i) for i in order]
elif kind == "pairs":
    # a balanced tree of unions: the deepest DSU
    rng.shuffle(name)
    step = 1
    while step < n:
        pairs += [(name[i], name[i + step]) for i in range(0, n - step, 2 * step)]
        step *= 2
elif kind == "same":
    pairs = [(1, 2)] * m
elif kind == "blocks":
    b = max(2, n // 5)
    for _ in range(m):
        s = rng.randrange(0, n, b)
        x, y = rng.randint(s + 1, min(n, s + b)), rng.randint(s + 1, min(n, s + b))
        pairs.append((x, y) if x != y else (1, 2))
while len(pairs) < m:
    x, y = rng.randint(1, n), rng.randint(1, n)
    if x != y:
        pairs.append((x, y))
pairs = pairs[:m]
print(n, m, q)
for x, y in pairs:
    print(*((x, y) if rng.random() < 0.5 else (y, x)))
for _ in range(q):
    p = rng.random()
    if n > 500 and p < 0.6:
        l, r = rng.randint(1, n // 20), n - rng.randint(0, n // 20)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    p = rng.random()
    if p < 0.2:
        k = 0
    elif p < 0.35:
        k = max(0, r - l - 1)
    elif p < 0.45:
        k = min(n, r - l + rng.randint(0, 1))
    else:
        k = rng.randint(0, r - l)
    print(l, r, k)
