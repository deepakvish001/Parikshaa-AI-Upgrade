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
if mode == "unit":
    a = [1] * n
elif mode == "zeros":
    a = [rng.choice((0, 0, 0, 5)) for _ in range(n)]
elif mode == "heavy":
    a = [10**6] * n
elif mode == "small":
    a = [rng.randint(0, 3) for _ in range(n)]
else:
    a = [rng.randint(0, 10**6) for _ in range(n)]
print(*a)
deg = [0] * (n + 1)
for x, y in e:
    print(x, y)
    deg[x] += 1
    deg[y] += 1
leaves = [i for i in range(1, n + 1) if deg[i] <= 1]
total = sum(a)
for k in range(q):
    s = rng.choice(leaves) if rng.random() < 0.6 else rng.randint(1, n)
    pick = rng.random()
    if pick < 0.2:
        need = total
    elif pick < 0.3:
        need = total + 1
    elif pick < 0.4:
        need = a[s - 1]
    elif pick < 0.5:
        need = a[s - 1] + 1
    elif mode == "far" or pick < 0.7:
        need = total - rng.randint(0, total // 10)
    else:
        need = rng.randint(1, max(1, total))
    print(s, max(1, min(10**15, need)))
