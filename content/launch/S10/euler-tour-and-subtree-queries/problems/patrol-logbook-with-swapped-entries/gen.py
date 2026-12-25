import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n = A[1]
kind = A[2]
def tree(n, shape):
    par = [0] * n
    for i in range(1, n):
        if shape == "path": par[i] = i - 1
        elif shape == "star": par[i] = 0
        elif shape == "binary": par[i] = (i - 1) // 2
        elif shape == "broom": par[i] = i - 1 if i < (n + 1) // 2 else (n + 1) // 2 - 1
        elif shape == "comb": par[i] = i - 1 if i < n // 2 else rng.randrange(max(1, n // 2))
        elif shape == "deep": par[i] = rng.randrange(max(0, i - 3), i)
        else: par[i] = rng.randrange(i)
    lab = list(range(2, n + 1))
    rng.shuffle(lab)
    lab = [1] + lab
    out = [0] * (n + 1)
    for i in range(1, n):
        out[lab[i]] = lab[par[i]]
    return out[2:], lab
shape = {"same": "binary", "scramble": "random", "leaves": "star", "undo": "deep", "front": "path", "whole": "binary"}.get(kind, kind)
par, lab = tree(n, shape)
kids = [[] for _ in range(n + 1)]
for v in range(2, n + 1):
    kids[par[v - 2]].append(v)
log = []
todo = [1]
while todo:
    v = todo.pop()
    log.append(v)
    c = kids[v][:]
    rng.shuffle(c)
    todo.extend(c)
q = 30000 if n > 1000 else rng.randint(10, 25)
at = {v: i for i, v in enumerate(log)}
leaf_groups = []
for v in range(1, n + 1):
    g = [c for c in kids[v] if not kids[c]]
    if len(g) > 1:
        leaf_groups.append(g)
start = log[:]
swaps = []
now = log[:]
def do(i, j):
    swaps.append((i + 1, j + 1))
    now[i], now[j] = now[j], now[i]
    at[now[i]], at[now[j]] = i, j
broken = []
if kind == "scramble":
    pre = []
    for _ in range(3):
        i, j = rng.randrange(n), rng.randrange(n)
        start[i], start[j] = start[j], start[i]
        pre.append((i, j))
    now[:] = start
    at.update({v: i for i, v in enumerate(now)})
    for i, j in reversed(pre):
        do(i, j)
if kind == "front":
    for k in range(q):
        do(0, 1 if k % 4 < 2 else n - 1)
while len(swaps) < q:
    if broken and (len(broken) > 2 or rng.random() < 0.6):
        do(*broken.pop())
        continue
    r = rng.random()
    if leaf_groups and (r < 0.3 or kind == "leaves"):
        x, y = rng.sample(rng.choice(leaf_groups), 2)
        do(at[x], at[y])
        continue
    if r < 0.45:
        i = rng.randrange(n - 1)
        j = i + 1
    elif r < 0.5:
        i = j = rng.randrange(n)
    else:
        i, j = rng.randrange(n), rng.randrange(n)
    if kind == "same" and r < 0.8:
        j = min(n - 1, i + 1)
    if kind == "whole" and rng.random() < 0.3:
        do(i, j)
    else:
        do(i, j)
        broken.append((i, j))
swaps = swaps[:q]
print(n, len(swaps))
print(*par)
print(*start)
for i, j in swaps:
    print(i, j)
