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
shape = {"exact": "path", "zero": "random", "none": "random", "all": "path", "far": "path", "side": "binary", "half": "path", "farcomb": "comb", "farbroom": "broom"}.get(kind, kind)
par, lab = tree(n, shape)
W = 10 ** 8 if kind.startswith("far") or kind == "all" else 1 if kind == "exact" else 3
if n > 1000 and kind in ("random", "binary", "star", "side", "deep", "comb", "path"):
    W = 1000
lens = [W if W == 10 ** 8 else rng.randint(1, W) for _ in range(n - 1)]
reach = []
for v in range(1, n + 1):
    if kind == "all":
        r = 10 ** 13
    elif kind == "zero":
        r = 0 if rng.random() < 0.7 else -1
    elif kind == "none":
        r = -1
    elif kind == "half":
        r = W * n // 2 if rng.random() < 0.9 else -1
    elif kind.startswith("far"):
        r = rng.randint(0, n) * W if rng.random() < 0.8 else -1
    else:
        top = W * (n if n <= 1000 else rng.choice([3, 50, n]))
        r = rng.randint(0, min(top, 10 ** 13)) if rng.random() < 0.7 else -1
        if n <= 1000 and rng.random() < 0.4:
            r = rng.randint(0, 4)
    reach.append(r)
print(n)
print(*par)
print(*lens)
print(*reach)
