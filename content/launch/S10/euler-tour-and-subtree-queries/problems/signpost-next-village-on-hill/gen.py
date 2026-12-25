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
shape = {"same": "random", "down": "path", "climb": "path", "hub": "star", "fork": "broom", "up": "deep"}.get(kind, kind)
par, lab = tree(n, shape)
q = 50000 if n > 1000 else rng.randint(8, 20)
ask = []
for i in range(q):
    u, t = rng.randint(1, n), rng.randint(1, n)
    if kind == "same" and rng.random() < 0.6:
        t = u
    if kind == "climb":
        u, t = 1 if i % 2 else lab[rng.randrange(5 if n > 5 else 1)], lab[rng.randrange(max(0, n - 10), n)]
    if kind == "down":
        a, b = rng.randrange(n), rng.randrange(n)
        u, t = lab[min(a, b)], lab[max(a, b)]
    if kind == "hub":
        u, t = 1, lab[rng.randrange(n // 2, n)]
    if kind == "fork":
        u = lab[(n + 1) // 2 - 1]
        t = lab[rng.randrange((n + 1) // 2 - 1, n)]
    if kind == "up" and rng.random() < 0.8:
        a, b = rng.randrange(n), rng.randrange(n)
        u, t = lab[max(a, b)], lab[min(a, b)]
    ask.append((u, t))
print(n, q)
print(*par)
for u, t in ask:
    print(u, t)
