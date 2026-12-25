import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind, top = A[1], A[2], A[3], A[4]
es = []
cur = 1
while cur < n:
    if kind == "cycle":
        s = n
    elif kind in ("path", "tree", "star"):
        s = 2
    elif kind in ("chain", "flower"):
        s = 3
    elif kind == "squares":
        s = 4
    elif kind == "big":
        s = rng.randint(max(3, n // 5), max(3, n // 2))
    else:
        s = rng.randint(2, 6)
    s = min(s, n - cur + 1)
    if kind in ("path", "chain", "big", "squares"):
        at = cur
    elif kind in ("star", "flower"):
        at = 1
    else:
        at = rng.randint(1, cur)
    block = [at] + list(range(cur + 1, cur + s))
    cur += s - 1
    if s == 2:
        es.append((at, block[1]))
    else:
        rng.shuffle(block)
        es += [(block[i], block[(i + 1) % s]) for i in range(s)]
name = perm(n)
rng.shuffle(es)
print(n, len(es), q)
low = 1 if top < 100 else top - 1000
for u, v in es:
    print(name[u - 1], name[v - 1], rng.randint(low, top))
for i in range(q):
    u, v = rng.sample(range(1, n + 1), 2)
    print(u, v)
