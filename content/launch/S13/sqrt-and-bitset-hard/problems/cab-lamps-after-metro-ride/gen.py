import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, shape, few, change = A[1], A[2], A[3], A[4], A[5]
up = [0, 0]
for i in range(2, n + 1):
    if shape == "path":
        p = i - 1
    elif shape == "two":
        p = max(1, i - 2)
    elif shape == "star":
        p = 1
    elif shape == "broom":
        p = i - 1 if i <= n * 2 // 3 else n * 2 // 3
    elif shape == "comb":
        p = i - 2 if i % 2 and i > 2 else i - 1
    elif shape == "fork":
        p = n // 8 if i == n - 149 else i - 1
    elif shape == "ribs":
        p = i - 151 if i > 1 and i % 450 == 1 else i - 1
    elif shape == "near":
        p = max(1, i - rng.randint(1, 6))
    else:
        p = rng.randint(1, i - 1)
    up.append(p)
name = [0, 1] + rng.sample(range(2, n + 1), n - 1)
parent = [0] * (n + 1)
for i in range(2, n + 1):
    parent[name[i]] = name[up[i]]
print(n, q)
print(*[rng.randint(1, few) for _ in range(n)])
if n > 1:
    print(*parent[2:])
edge = max(1, n // 40)
for i in range(q):
    if rng.randint(1, 100) <= change and i < q - 1:
        x = rng.randint(1, edge) if rng.random() < 0.6 else rng.randint(1, n)
        print(1, name[x], rng.randint(1, few))
    elif n > 300 and rng.random() < 0.9 and shape not in ("fork", "ribs"):
        u = rng.randint(1, edge) if shape in ("path", "broom") else rng.randint(n - edge + 1, n)
        v = rng.randint(n - edge + 1, n)
        if rng.random() < 0.5:
            u, v = v, u
        print(2, name[u], name[v])
    else:
        print(2, rng.randint(1, n), rng.randint(1, n))
