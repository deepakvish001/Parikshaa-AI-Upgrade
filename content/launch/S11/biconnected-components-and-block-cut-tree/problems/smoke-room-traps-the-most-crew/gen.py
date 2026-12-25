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
E = make(n, "blocks" if kind == "doors" else kind)[:60000]
if kind in ("path", "line", "chain", "flower"):
    k = 1
elif kind == "doors":
    k = n // 3 + 1
else:
    k = rng.randint(1, max(1, n // 4))
heavy = big or kind == "ring"
people = [100000 if big and kind in ("path", "line", "chain", "flower") else rng.randint(0, 100000 if heavy else 3) for _ in range(n)]
if kind == "line":
    doors = [1]
else:
    doors = rng.sample(range(1, n + 1), k)
touched = set(doors)
adj = [[] for _ in range(n + 1)]
for a, b in E:
    adj[a].append(b)
    adj[b].append(a)
todo = list(doors)
left = 1
while True:
    while todo:
        x = todo.pop()
        for y in adj[x]:
            if y not in touched:
                touched.add(y)
                todo.append(y)
    while left <= n and left in touched:
        left += 1
    if left > n:
        break
    doors.append(left)
    touched.add(left)
    todo.append(left)
print(n, len(E), len(doors))
print(*people)
print(*doors)
for a, b in E:
    print(a, b)
