import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def shape(n, kind, cap):
    E = []
    if kind in ("path", "dpath", "cycle", "same"):
        E = [(i, i + 1) for i in range(1, n)]
        if kind == "dpath":
            for i in rng.sample(range(1, n), min(max(n // 3, 1), n - 1, cap - (n - 1))) if n > 1 else []:
                E.append((i + 1, i))
        if kind == "cycle" and n > 2:
            E.append((n, 1))
    elif kind == "star":
        E = [(1, i) for i in range(2, n + 1)]
    elif kind == "tree":
        E = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
    elif kind == "rings":
        nxt = 2
        while nxt <= n:
            size = min(rng.randint(1, 4), n - nxt + 1)
            root = rng.randint(max(1, nxt - 3), nxt - 1)
            ring = [root] + list(range(nxt, nxt + size))
            nxt += size
            E += list(zip(ring, ring[1:]))
            if size > 1 or rng.random() < 0.4:
                E.append((ring[-1], root))
    elif kind == "sparse":
        E = [(rng.randint(max(1, i - 4), i - 1), i) for i in range(2, n + 1)]
        for _ in range(n // 4 + 1):
            if n > 1:
                u = rng.randint(1, n - 1)
                E.append((u, min(n, u + rng.randint(1, 6))))
    else:
        if n > 1:
            for _ in range(rng.randint(0, min(cap, n + n // 2))):
                E.append(tuple(rng.sample(range(1, n + 1), 2)))
    E = E[:cap]
    name = list(range(1, n + 1))
    rng.shuffle(name)
    ends = (name[0], name[n - 1])
    E = [(name[u - 1], name[v - 1]) for u, v in E]
    E = [(v, u) if rng.random() < 0.5 else (u, v) for u, v in E]
    rng.shuffle(E)
    return E, ends
def special(n, kind):
    E = []
    if kind in ("ladder", "oddladder"):
        half = n // 2
        for i in range(1, half):
            E += [(i, i + 1), (half + i, half + i + 1)]
        E += [(i, half + i) for i in range(1, half + 1, 1 if n < 100 else 3)]
        if kind == "oddladder" and half > 1:
            E.append((half - 1, 2 * half))
    elif kind in ("flower", "squares"):
        size = 2 if kind == "flower" else 3
        v = 2
        while v + size - 1 <= n:
            ring = [1 if rng.random() < 0.3 else max(1, v - 1)] + list(range(v, v + size))
            E += list(zip(ring, ring[1:])) + [(ring[-1], ring[0])]
            v += size
    elif kind == "theta":
        v = 3
        while v <= n:
            length = min(rng.randint(1, 4), n - v + 1)
            chain = [1] + list(range(v, v + length)) + [2]
            E += list(zip(chain, chain[1:]))
            v += length
    else:
        ring = n - (1 if kind == "evenring" and n % 2 else 0) - (1 if kind == "oddring" and n % 2 == 0 else 0)
        E = [(i, i + 1) for i in range(1, ring)] + ([(ring, 1)] if ring > 1 else [])
    name = list(range(1, n + 1))
    rng.shuffle(name)
    E = [(name[u - 1], name[v - 1]) for u, v in E]
    rng.shuffle(E)
    return E[:60000]
if kind in ("ladder", "oddladder", "flower", "squares", "theta", "evenring", "oddring"):
    E = special(n, kind)
else:
    E, ends = shape(n, kind, 60000)
if n <= 12:
    E = E[:15]
print(n, len(E))
for u, v in E:
    print(u, v)
