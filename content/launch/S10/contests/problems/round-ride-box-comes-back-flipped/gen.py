import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, m, kind = A
lanes = []
label = list(range(1, n + 1))
rng.shuffle(label)


def add(a, b, r):
    lanes.append((label[a], label[b], r))


def ring(nodes, odd):
    size = len(nodes)
    total = 0
    for i in range(size):
        r = rng.randint(0, 1)
        if i == size - 1:
            r = (total ^ odd) & 1
        total ^= r
        add(nodes[i], nodes[(i + 1) % size], r)


if kind in ("ringodd", "ringeven"):
    ring(list(range(n)), 1 if kind == "ringodd" else 0)
elif kind in ("shortcut", "shortgood"):
    mark = [rng.randint(0, 1) for _ in range(n)]
    for i in range(n):
        add(i, (i + 1) % n, mark[i] ^ mark[(i + 1) % n])
    extra = min(m - n, 1 + rng.randint(0, 2))
    for _ in range(max(1, extra)):
        a, b = sorted(rng.sample(range(n), 2)) if n > 1 else (0, 0)
        if rng.randint(0, 1):
            a, b = b, a
        add(a, b, mark[a] ^ mark[b] ^ (1 if kind == "shortcut" else 0))
elif kind == "blocks":
    at = 0
    while at < n:
        size = min(n - at, rng.randint(1, 5))
        nodes = list(range(at, at + size))
        if size > 1 or rng.randint(0, 1):
            ring(nodes, rng.randint(0, 1))
        if at > 0:
            add(rng.randrange(at), at, rng.randint(0, 1))
        at += size
elif kind == "dag":
    for _ in range(m):
        a, b = rng.randrange(n), rng.randrange(n)
        if a == b:
            continue
        add(min(a, b), max(a, b), rng.randint(0, 1))
elif kind == "selfs":
    for i in range(n - 1):
        add(i, i + 1, 1)
    for i in range(n):
        if len(lanes) < m and rng.randint(0, 1):
            add(i, i, rng.randint(0, 1))
elif kind == "eight":
    mark = [rng.randint(0, 1) for _ in range(n)]
    hub = 0
    i = 1
    while i < n:
        size = min(n - i, rng.randint(1, 6))
        nodes = [hub] + list(range(i, i + size))
        for j in range(len(nodes)):
            a, b = nodes[j], nodes[(j + 1) % len(nodes)]
            add(a, b, mark[a] ^ mark[b])
        i += size
    if n > 1:
        last = lanes.pop()
        lanes.append((last[0], last[1], last[2] ^ rng.randint(0, 1)))
elif kind == "twoway":
    mark = [rng.randint(0, 1) for _ in range(n)]
    for i in range(1, n):
        p = i - 1 if rng.randint(0, 2) else rng.randrange(i)
        add(p, i, mark[p] ^ mark[i])
        add(i, p, mark[p] ^ mark[i])
    if seed % 2 and n > 1:
        last = lanes.pop()
        lanes.append((last[0], last[1], last[2] ^ 1))
elif kind == "noramp":
    for _ in range(m):
        add(rng.randrange(n), rng.randrange(n), 0)
elif kind == "allramp":
    for _ in range(m):
        add(rng.randrange(n), rng.randrange(n), 1)
else:
    for _ in range(m):
        add(rng.randrange(n), rng.randrange(n), rng.randint(0, 1))
lanes = lanes[:m]
if kind != "ordered":
    rng.shuffle(lanes)
print(n, len(lanes))
for lane in lanes:
    print(*lane)
