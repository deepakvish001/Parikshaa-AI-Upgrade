import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = n > 1000
top = 10**9 if big else 9
if kind == "path":
    links = [(i, i + 1) for i in range(1, n)]
    opened = [0 if i % 2 == 1 else 1 for i in range(n)]
    w = [rng.randint(top // 2, top) for _ in range(n)]
elif kind == "star":
    links = [(1, i) for i in range(2, n + 1)]
    opened = [0] + [1] * (n - 1)
    w = [rng.randint(top // 2, top) for _ in range(n)]
elif kind == "double":
    half = max(1, n // 2)
    links = [(i, i + 1) for i in range(1, half)]
    for i in range(half + 1, n + 1):
        links.append((i, rng.randint(1, half)))
        links.append((i, rng.randint(1, half)))
    opened = [1] * half + [0] * (n - half)
    w = [rng.randint(0, top) for _ in range(n)]
elif kind == "allclosed":
    links = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(n)]
    opened = [0] * n
    w = [rng.randint(0, top) for _ in range(n)]
elif kind == "allopen":
    links = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(n)]
    opened = [1] * n
    w = [rng.randint(0, top) for _ in range(n)]
elif kind == "zero":
    links = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(n)]
    opened = [rng.randint(0, 1) for _ in range(n)]
    w = [rng.choice([0, 0, 0, 1]) for _ in range(n)]
elif kind == "nogain":
    links = [(i, i + 1) for i in range(1, n - 1)]
    opened = [1] * (n - 1) + [0]
    w = [rng.randint(1, top) for _ in range(n - 1)] + [1]
elif kind == "equal":
    links = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(n)]
    opened = [rng.randint(0, 1) for _ in range(n)]
    w = [top] * n
else:
    m = rng.randint(0, 3 * n // 2)
    links = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
    opened = [1 if rng.random() < 0.55 else 0 for _ in range(n)]
    w = [rng.randint(0, top) for _ in range(n)]
links = [(u, v) for u, v in links if u != v][:30000]
print(n, len(links))
print(*w)
print(*opened)
for u, v in links:
    print(u, v)
