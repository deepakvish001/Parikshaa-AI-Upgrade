import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m, k, q = A[1], A[2], A[3], A[4], A[5]
links = []
hired = []
top = 10**6
def pair():
    u, v = rng.sample(range(1, n + 1), 2)
    return u, v
def forward():
    u, v = pair()
    return (min(u, v), max(u, v))
if kind == "deep":
    for i in range(1, n):
        links.append((i, i + 1, top))
    for i in range(2, n - 1):
        links.append((i, n, rng.randint(1, 9000)))
    while len(links) < m:
        u, v = pair()
        if u < v:
            u, v = v, u
        links.append((u, v, rng.randint(1, top)))
    hired = [(1, rng.randint(2, n - 1)) for _ in range(k // 2)]
    hired += [(rng.randint(2, n - 1), n) for _ in range(k - len(hired))]
    nights = [[rng.randint(0, top) for _ in range(k)] for _ in range(q)]
else:
    cap = {"small": 9, "binary": 1, "match": 8, "parallel": 9, "dense": top, "backward": 9}[kind]
    if kind == "match":
        for i in range(k):
            a, b = 2 + i % max(1, n - 2), 2 + (i + 1) % max(1, n - 2)
            a = min(a, n - 1)
            b = min(b, n - 1)
            hired.append((1, a) if i % 3 == 0 else (a, n) if i % 3 == 1 else ((a, b) if a != b else (1, n)))
        for _ in range(m):
            u, v = forward()
            links.append((u, v, rng.randint(1, cap)))
    elif kind == "parallel":
        for i in range(k):
            hired.append((1, n))
        for _ in range(m):
            u, v = pair()
            links.append((u, v, rng.randint(0, cap)))
    else:
        for _ in range(m):
            u, v = forward() if rng.random() < 0.7 else pair()
            if kind == "backward" and rng.random() < 0.5:
                u, v = max(u, v), min(u, v)
            links.append((u, v, rng.randint(0, cap)))
        hired = [forward() if rng.random() < 0.8 else pair() for _ in range(k)]
    high = {"small": 12, "binary": 2, "match": 10, "parallel": 9, "dense": top, "backward": 12}[kind]
    nights = [[rng.choice([0, rng.randint(0, high), high]) for _ in range(k)] for _ in range(q)]
print(n, len(links), k, q)
for l in links:
    print(*l)
for h in hired:
    print(*h)
for night in nights:
    print(*night)
