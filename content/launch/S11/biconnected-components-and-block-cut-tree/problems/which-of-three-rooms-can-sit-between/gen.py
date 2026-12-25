import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind = A[1], A[2], A[3]
es = []
cur = 1
while cur < n:
    if kind == "cycle":
        s = n
    elif kind in ("path", "tree", "star"):
        s = 2
    elif kind in ("chain", "flower"):
        s = 3
    elif kind == "dense":
        s = rng.randint(3, 7)
    elif kind == "big":
        s = rng.randint(max(3, n // 6), max(3, n // 3))
    else:
        s = rng.randint(2, 5)
    s = min(s, n - cur + 1)
    if kind in ("path", "chain", "big"):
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
        ring = [(block[i], block[(i + 1) % s]) for i in range(s)]
        es += ring
        if kind in ("dense", "mix", "big"):
            have = {frozenset(e) for e in ring}
            for _ in range(s // 2):
                u, v = rng.sample(block, 2)
                if frozenset((u, v)) not in have and len(es) + (n - cur) * 2 < 39000:
                    have.add(frozenset((u, v)))
                    es.append((u, v))
name = perm(n)
rng.shuffle(es)
print(n, len(es), q)
for u, v in es:
    print(name[u - 1], name[v - 1])
for i in range(q):
    t = rng.sample(range(1, n + 1), 3)
    if i % 2:
        u, v = es[rng.randrange(len(es))]
        w = t[0] if t[0] not in (u, v) else (t[1] if t[1] not in (u, v) else t[2])
        t = [u, v, w]
        rng.shuffle(t)
        t = [name[x - 1] for x in t]
    print(*t)
