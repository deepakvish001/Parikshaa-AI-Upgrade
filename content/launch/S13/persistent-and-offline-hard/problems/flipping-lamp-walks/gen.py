import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
name = list(range(1, n + 1))
rng.shuffle(name)
color = [rng.randint(0, 1) for _ in range(n + 1)]
color[name[0]], color[name[-1]] = 0, 1
pairs = []


def even_pair():
    while True:
        x, y = rng.randint(1, n), rng.randint(1, n)
        if color[x] != color[y]:
            return x, y


def odd_pair():
    for _ in range(50):
        x, y = rng.randint(1, n), rng.randint(1, n)
        if x != y and color[x] == color[y]:
            return x, y
    return even_pair()


if kind == "even":
    pairs = [even_pair() for _ in range(m)]
elif kind == "late":
    # two sides fit for a long time, then one tunnel breaks it
    pairs = [even_pair() for _ in range(m)]
    pairs[-1 - rng.randint(0, m // 10)] = odd_pair()
elif kind == "path":
    pairs = [(name[i], name[i + 1]) for i in range(n - 1)]
    rng.shuffle(pairs)
    pairs = pairs[:max(1, m - 1)]
    if n > 2:
        pairs.append((name[0], name[2]))
elif kind == "tri":
    # small groups with triangles first, then joined into larger and larger groups
    for i in range(0, n - 2, 6):
        pairs += [(name[i], name[i + 1]), (name[i + 1], name[i + 2]), (name[i], name[i + 2])]
    late = [(name[i], name[i + 1]) for i in range(n - 1)]
    rng.shuffle(late)
    pairs = pairs[:max(1, m // 2)] + late
elif kind == "tree":
    step = 1
    while step < n:
        pairs += [(name[i], name[i + step]) for i in range(0, n - step, 2 * step)]
        step *= 2
elif kind == "same":
    pairs = [(1, 2)] * m
elif kind == "star":
    pairs = [(name[0], x) for x in name[1:]]
while len(pairs) < m:
    x, y = rng.randint(1, n), rng.randint(1, n)
    if x != y:
        pairs.append((x, y))
print(n, m, q)
for x, y in pairs[:m]:
    print(*((x, y) if rng.random() < 0.5 else (y, x)))
for _ in range(q):
    a, b = rng.randint(1, n), rng.randint(1, n)
    print(a, a if rng.random() < 0.15 else b)
