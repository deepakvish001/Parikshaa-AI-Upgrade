import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
name = perm(n)
if kind == "asis":
    name = list(range(1, n + 1))
    kind = "cycle"
tracks = []
free = [0]
def add(a, b, t):
    if a == b or len(tracks) >= m:
        return
    if n <= 12 and t == 2:
        if free[0] >= 10:
            t = 1
        else:
            free[0] += 1
    tracks.append((name[a - 1], name[b - 1], t))
if kind == "random":
    share = rng.random()
    while len(tracks) < m and n > 1:
        add(rng.randint(1, n), rng.randint(1, n), 2 if rng.random() < share else 1)
elif kind == "path":
    for i in range(1, n):
        add(i, i + 1, 2)
elif kind == "doubled":
    for i in range(1, n):
        add(i, i + 1, 2)
        add(i + 1, i, 2 if i % 2 else 1)
elif kind == "cycle":
    for i in range(1, n + 1):
        add(i, i % n + 1, 2)
elif kind == "bypass":
    half = n // 2
    for i in range(1, half):
        add(i, i + 1, 2)
    add(half, half + 1, 1)
    for i in range(half + 1, n):
        add(i, i + 1, 1)
    add(n, 1, 1)
    while len(tracks) < m and half > 2:
        a = rng.randint(1, half - 2)
        add(a + 2, a, 1)
elif kind == "beads":
    i = 1
    while i + 2 <= n:
        add(i, i + 1, 2)
        add(i + 1, i + 2, 2)
        add(i + 2, i, rng.choice([1, 2]))
        if i + 3 <= n:
            add(i + 2, i + 3, 2)
        i += 3
elif kind == "outside":
    i = 1
    while i + 2 <= n:
        add(i, i + 1, 2)
        add(i + 1, i + 2, 1)
        add(i + 2, i, 1)
        add(i + 1, i, 1)
        if i + 3 <= n:
            add(i + 2, i + 3, rng.choice([1, 2]))
        i += 3
elif kind == "petals":
    i = 2
    while i + 1 <= n:
        add(1, i, 2)
        add(i, i + 1, rng.choice([1, 2]))
        add(i + 1, 1, rng.choice([1, 2]))
        i += 2
while len(tracks) < m and n > 1 and kind in ("path", "cycle", "doubled") and m > 2 * n:
    a = rng.randint(1, n - 1)
    add(a + 1, a, 1)
rng.shuffle(tracks)
print(n, len(tracks))
for u, v, t in tracks:
    print(u, v, t)
