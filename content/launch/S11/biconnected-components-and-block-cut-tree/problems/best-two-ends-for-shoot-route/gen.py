import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def make(n, kind, extra=0):
    E = []
    if kind in ("path", "line"):
        E = [(i, i + 1) for i in range(1, n)]
    elif kind == "tree":
        E = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
    elif kind == "star":
        E = [(1, i) for i in range(2, n + 1)]
    elif kind == "ring":
        E = [(i, i + 1) for i in range(1, n)] + ([(n, 1)] if n > 2 else [])
    elif kind in ("random", "dense"):
        E = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
        more = extra if extra else (rng.randint(0, n) if kind == "random" else 2 * n)
        for _ in range(more):
            if n > 1:
                E.append(tuple(rng.sample(range(1, n + 1), 2)))
    else:
        used = 1
        while used < n:
            a = used if kind == "chain" else 1 if kind == "flower" else rng.randint(1, used)
            s = min(n - used, 2 if kind == "chain" else rng.randint(1, 4))
            ring = [a] + list(range(used + 1, used + s + 1))
            E += [(ring[i], ring[i + 1]) for i in range(s)]
            if s > 1:
                E.append((ring[-1], a))
                if s > 2 and rng.random() < 0.4:
                    E.append((ring[0], ring[2]))
            used += s
    name = list(range(1, n + 1))
    if kind != "line":
        rng.shuffle(name)
    out, seen = [], set()
    for a, b in E:
        key = (min(a, b), max(a, b))
        if key in seen:
            continue
        seen.add(key)
        x, y = name[a - 1], name[b - 1]
        out.append((x, y) if rng.random() < 0.5 else (y, x))
    if kind != "line":
        rng.shuffle(out)
    return out

n, kind = A[1], A[2]
big = n > 1000
E = make(n, kind)[:60000]
print(n, len(E))
if big and kind in ("ring", "dense", "random"):
    print(*[100000 - rng.randint(0, 2) for _ in range(n)])
else:
    top = rng.choice([1, 3, 100000]) if not big else 100000
    print(*[rng.randint(1, top) for _ in range(n)])
for a, b in E:
    print(a, b)
