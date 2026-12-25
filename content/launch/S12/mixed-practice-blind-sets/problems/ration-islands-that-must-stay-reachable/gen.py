import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, extra, kind, mk = A[1], A[2], A[3], A[4]
E = []
if kind == "star":
    E = [(1, i) for i in range(2, n + 1)]
elif kind == "path" or kind == "cycle":
    E = [(i, i + 1) for i in range(1, n)]
    if kind == "cycle" and n > 2:
        E.append((n, 1))
elif kind == "broom":
    half = max(1, n // 2)
    E = [(i, i + 1) for i in range(1, half)] + [(half, i) for i in range(half + 1, n + 1)]
elif kind == "twin":
    for i in range(2, n + 1):
        p = rng.randint(1, i - 1)
        E.append((p, i))
        if rng.random() < 0.5:
            E.append((i, p))
elif kind == "rings":
    for i in range(1, n):
        E.append((i, i + 1))
    for i in range(1, n - 1, 6):
        E.append((i + 2, i))
else:
    E = [(rng.randint(1 if kind != "deep" else max(1, i - 2), i - 1), i) for i in range(2, n + 1)]
for _ in range(extra):
    if n < 2:
        break
    a, b = rng.sample(range(1, n + 1), 2)
    E.append((a, b))
name = list(range(1, n + 1))
rng.shuffle(name)
E = [(name[a - 1], name[b - 1]) for a, b in E]
rng.shuffle(E)
if mk == "all":
    M = list(range(1, n + 1))
elif mk == "one":
    M = [rng.randint(1, n)]
elif mk == "two":
    M = rng.sample(range(1, n + 1), min(2, n))
elif mk == "leaves":
    deg = [0] * (n + 1)
    for a, b in E:
        deg[a] += 1
        deg[b] += 1
    M = [x for x in range(1, n + 1) if deg[x] == 1] or [1]
else:
    M = rng.sample(range(1, n + 1), rng.randint(1, n))
print(n, len(E), len(M))
print(*M)
for a, b in E:
    print(a, b)
