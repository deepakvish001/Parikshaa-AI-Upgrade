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
shape = {"all": "random", "one": "random", "chainq": "path", "leaves": "star", "heavy": "path", "deepheavy": "deep", "nest": "comb"}.get(kind, kind)
par, lab = tree(n, shape)
days = []
if n <= 1000:
    q = rng.randint(3, 8)
    for d in range(q):
        k = n - 1 if kind == "all" else 1 if kind == "one" else rng.randint(1, n - 1)
        days.append(rng.sample(range(2, n + 1), k))
else:
    q = 50000
    if kind == "heavy":
        days = [[lab[rng.randint(n - 20, n - 1)]] for _ in range(q)]
    elif kind == "deepheavy":
        days = [[rng.randint(2, n)] for _ in range(q)]
    elif kind == "all":
        days = [rng.sample(range(2, n + 1), n - 1)]
    elif kind == "nest":
        days = [rng.sample(lab[1 : n // 2], 1000) for _ in range(50)]
    elif kind == "broom":
        days = [[lab[1]]] + [[lab[rng.randint(n // 2, n - 1)]] for _ in range(q - 1)]
    else:
        q = 5000
        days = [rng.sample(range(2, n + 1), 10) for _ in range(q)]
print(n, len(days))
print(*par)
for d in days:
    print(len(d), *d)
