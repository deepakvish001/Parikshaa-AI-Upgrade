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
shape = {"max": "path", "roots": "random", "asks": "path", "leaves": "broom", "zero": "random", "flat": "binary", "steep": "comb"}.get(kind, kind)
par, lab = tree(n, shape)
q = 40000 if n > 1000 else rng.randint(10, 30)
events = []
for i in range(q):
    v = lab[rng.randrange(n)]
    x, k = rng.randint(0, 10), rng.randint(0, 10)
    ask = rng.random() < 0.5
    if kind == "max":
        x = k = 10
        v = lab[rng.randrange(min(n, 5))]
        ask = i >= q - q // 4
    elif kind == "roots":
        ask = i % 2 == 1
        if ask and rng.random() < 0.6:
            v = 1
    elif kind == "asks":
        ask = i % 100 != 0
        v = lab[rng.randrange(5 if n > 5 else n)] if ask else v
    elif kind == "leaves":
        v = lab[rng.randrange((n + 1) // 2 - 1, n)] if rng.random() < 0.7 else v
    elif kind == "zero":
        if rng.random() < 0.7:
            x = 0
        if rng.random() < 0.7:
            k = 0
    elif kind == "flat":
        k = 0
    elif kind == "steep":
        x = 0
    if n <= 1000 and rng.random() < 0.3:
        v = lab[rng.randrange(min(n, 3))]
    events.append((2, v) if ask else (1, v, x, k))
if all(e[0] == 1 for e in events):
    events[-1] = (2, 1)
print(n, len(events))
print(*par)
for e in events:
    print(*e)
