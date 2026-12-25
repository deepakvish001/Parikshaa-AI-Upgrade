import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
links = []
if kind == "random":
    m = rng.randint(0, A[3])
    for _ in range(m if n > 1 else 0):
        u, v = rng.sample(range(1, n + 1), 2)
        links.append((u, v, rng.randint(0, 1)))
elif kind == "radio":
    m = A[3]
    for _ in range(m):
        u, v = rng.sample(range(1, n + 1), 2)
        links.append((u, v, 1 if rng.random() < 0.85 else 0))
elif kind == "chain":
    mid = list(range(2, n))
    rng.shuffle(mid)
    path = [1] + mid + [n]
    links = [(path[i], path[i + 1], 0) for i in range(n - 1)]
    links.reverse()
elif kind == "alternate":
    links = [(i, i + 1, i % 2) for i in range(1, n)]
    links.reverse()
elif kind == "detour":
    k = n // 2
    spine = list(range(1, k)) + [n]
    links = [(spine[i], spine[i + 1], 1) for i in range(len(spine) - 1)]
    spare = k
    for x in spine[1:-1]:
        links.append((x, spare, 0))
        spare += 1
    links.reverse()
elif kind == "blocked":
    links = [(1, i, 1) for i in range(2, n)]
    links += [(i, n, 1) for i in range(2, n)]
    links = links[:A[3]]
else:
    links = [(i, i + 1, 0) for i in range(1, n - 1)]
    links.append((n - 1, n, 1))
    for _ in range(A[3] - len(links)):
        u, v = rng.sample(range(1, n), 2)
        links.append((u, v, 1))
print(n, len(links))
for u, v, t in links:
    print(u, v, t)
