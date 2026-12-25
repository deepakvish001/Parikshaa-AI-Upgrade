import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
name = [1] + [x + 1 for x in perm(n - 1)]
if kind == "asis":
    name = list(range(1, n + 1))
    kind = "shortcuts"
tracks = []
def add(a, b):
    if a != b and len(tracks) < m:
        tracks.append((name[a - 1], name[b - 1]))
if n == 1:
    pass
elif kind == "random":
    while len(tracks) < m:
        add(rng.randint(1, n), rng.randint(1, n))
elif kind == "tree":
    for i in range(2, n + 1):
        add(rng.randint(max(1, i - 3), i - 1), i)
    while len(tracks) < m:
        a, b = rng.randint(1, n), rng.randint(1, n)
        add(min(a, b), max(a, b))
elif kind == "back":
    for i in range(2, n + 1):
        add(rng.randint(max(1, i - 2), i - 1), i)
    while len(tracks) < m:
        a = rng.randint(2, n)
        add(a, max(2, a - rng.randint(1, 3)))
elif kind == "diamonds":
    i = 1
    while i + 3 <= n:
        add(i, i + 1)
        add(i, i + 2)
        add(i + 1, i + 3)
        add(i + 2, i + 3)
        i += 3
elif kind == "path":
    for i in range(1, n):
        add(i, i + 1)
elif kind == "comb":
    half = n // 2
    for i in range(1, half):
        add(i, i + 1)
    for i in range(half + 1, n + 1):
        add(half, i)
        add(1, i)
elif kind == "shortcuts":
    for i in range(1, n):
        add(i, i + 1)
    while len(tracks) < m:
        a = rng.randint(max(2, n // 2), n)
        add(rng.choice([1, max(1, a - 2)]), a)
elif kind == "ring":
    for i in range(1, n + 1):
        add(i, i % n + 1)
elif kind == "outsiders":
    half = max(1, n // 2)
    for i in range(2, half + 1):
        add(i - 1, i)
    for i in range(half + 1, n + 1):
        add(i, rng.randint(1, half))
    while len(tracks) < m and n - half > 1:
        add(rng.randint(half + 1, n), rng.randint(half + 1, n))
elif kind == "star":
    for i in range(2, n + 1):
        add(1, i)
    while len(tracks) < m and n > 2:
        add(rng.randint(2, n), rng.randint(2, n))
rng.shuffle(tracks)
print(n, len(tracks))
for u, v in tracks:
    print(u, v)
