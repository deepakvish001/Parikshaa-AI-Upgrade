import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind, mode = A[1], A[2], A[3], A[4]
def tree(n, kind):
    e = []
    for i in range(2, n + 1):
        if kind == "path":
            p = i - 1
        elif kind == "star":
            p = 1
        elif kind == "binary":
            p = i // 2
        elif kind == "deep":
            p = rng.randint(max(1, i - 3), i - 1)
        elif kind == "broom":
            p = i - 1 if i <= n // 2 else n // 2
        elif kind == "spider":
            k = max(1, int(n ** 0.5))
            p = i - k if i - k >= 1 else 1
        elif kind == "cater":
            p = i - 1 if i <= n // 2 else rng.randint(1, max(1, n // 2))
        elif kind == "twostar":
            p = 1 if i == 2 else 1 + i % 2
        else:
            p = rng.randint(1, i - 1)
        e.append((p, i))
    name = list(range(1, n + 1))
    rng.shuffle(name)
    rng.shuffle(e)
    out = []
    for a, b in e:
        if rng.random() < 0.5:
            a, b = b, a
        out.append((name[a - 1], name[b - 1]))
    return out
print(n, q)
e = tree(n, kind)
for a, b in e:
    print(a, b)
deg = [0] * (n + 1)
for a, b in e:
    deg[a] += 1
    deg[b] += 1
leaves = [i for i in range(1, n + 1) if deg[i] <= 1]
events = []
for j in range(q):
    if mode == "asks":
        t = 1 if j < q // 2 else 2
    elif mode == "toggle":
        t = 1 if j % 3 else 2
    else:
        t = rng.randint(1, 2)
    if mode == "toggle" and t == 1:
        at = leaves[rng.randrange(min(3, len(leaves)))]
    elif mode == "asks" and t == 2:
        at = rng.choice(leaves)
    else:
        at = rng.randint(1, n)
    events.append((t, at))
if all(t == 1 for t, at in events):
    events[-1] = (2, events[-1][1])
for t, at in events:
    print(t, at)
