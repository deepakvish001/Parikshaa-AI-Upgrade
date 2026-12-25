import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind = A[1], A[2], A[3]
lab = perm(n)
to = [0] * n
pairs = []
def rnd():
    return (rng.randrange(n), rng.randrange(n))
if kind == "random":
    to = [rng.randrange(n) for _ in range(n)]
elif kind == "loop":
    to = [(i + 1) % n for i in range(n)]
    for _ in range(q):
        x, y = rnd()
        pairs.append((x, x) if rng.random() < 0.1 else (x, y))
elif kind == "self":
    to = list(range(n))
elif kind == "star":
    to = [0] * n
elif kind == "path":
    to = [max(i - 1, 0) for i in range(n)]
    for _ in range(q):
        if rng.random() < 0.5:
            pairs.append((n - 1 - rng.randint(0, min(3, n - 1)), n - 1 - rng.randint(0, min(3, n - 1))))
        else:
            pairs.append((n - 1, rng.randrange(n)))
elif kind == "path2":
    # two long tails of equal length that join at node 0
    half = (n - 1) // 2
    to = [max(i - 1, 0) for i in range(n)]
    if half >= 1 and half + 1 < n:
        to[half + 1] = 0
    pairs = [(half, min(2 * half, n - 1)) if rng.random() < 0.7 else rnd() for _ in range(q)]
elif kind == "tailloop":
    # tails of different lengths running into a circle
    size = max(1, n // 5)
    for i in range(n):
        if i < size:
            to[i] = (i + 1) % size
        elif i == n // 2:
            to[i] = rng.randrange(size)
        else:
            to[i] = i - 1
elif kind == "shallow":
    to = [rng.randrange(min(max(i, 1), 4)) for i in range(n)]
    to[0] = rng.randrange(min(n, 4))
if not pairs:
    pairs = [rnd() for _ in range(q)]
out = [0] * n
for i in range(n):
    out[lab[i] - 1] = lab[to[i]]
print(n, q)
print(*out)
for a, b in pairs:
    print(lab[a], lab[b])
