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

n, q, kind, size = A[1], A[2], A[3], A[4]
big = n > 1000
E = make(n, kind)[:40000]
lists = []
left = 60000 if big else 10**9
for i in range(q):
    if big:
        k = min(left - (q - i - 1), n if size == 0 else size)
    elif size == 0:
        k = n
    else:
        k = rng.randint(1, min(n, size))
    k = max(1, k)
    left -= k
    if big and kind == "line" and k == 2:
        rooms = [rng.randint(1, 3), n - rng.randint(0, 3)]
    else:
        rooms = rng.sample(range(1, n + 1), k)
    lists.append(rooms)
print(n, len(E), q)
for a, b in E:
    print(a, b)
for rooms in lists:
    print(len(rooms), *rooms)
