import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
x = sorted(rng.sample(range(top + 1), n))
if kind == "far":
    half = n // 2
    x = list(range(half)) + list(range(10**9 - (n - half) + 1, 10**9 + 1))
s = rng.randint(1, n)
tracks = []
if kind == "loops":
    for _ in range(m):
        v = rng.randint(1, n)
        tracks.append((v, v))
elif kind == "doubles":
    while len(tracks) + 2 <= m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        if abs(u - v) > 2:
            v = max(1, u - 1)
        tracks += [(u, v), (v, u)]
elif kind == "pairs":
    order = list(range(1, n + 1))
    for j in range(m):
        u = order[(2 * j) % n]
        v = order[(2 * j + 1) % n]
        tracks.append((u, v))
elif kind == "nested":
    for j in range(m):
        i = j % (n // 2)
        tracks.append((i + 1, n - i))
elif kind == "few":
    spots = rng.sample(range(1, n + 1), min(n, 4))
    tracks = [(rng.choice(spots), rng.choice(spots)) for _ in range(m)]
elif kind == "far":
    s = 1
    tracks = [(n, n - 1), (n - 1, n), (1, 2), (2, 1)][:m]
else:
    tracks = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
print(n, len(tracks), s)
print(*x)
for u, v in tracks:
    print(u, v)
