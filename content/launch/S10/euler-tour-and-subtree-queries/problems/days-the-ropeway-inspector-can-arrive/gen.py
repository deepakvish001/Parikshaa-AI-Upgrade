import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
par = [0] * n
target = None
if kind in ("path", "star", "binary", "deep", "random"):
    for i in range(1, n):
        if kind == "path": par[i] = i - 1
        elif kind == "star": par[i] = 0
        elif kind == "binary": par[i] = (i - 1) // 2
        elif kind == "deep": par[i] = rng.randrange(max(0, i - 3), i)
        else: par[i] = rng.randrange(i)
elif kind in ("equal", "distinct", "even", "big"):
    par[1] = 0
    target = 1
    i = 2
    step = 0
    fixed = rng.choice([2, 3, 7]) if n <= 1000 else rng.choice([3, 4])
    while i < n:
        step += 1
        if kind == "equal": s = fixed
        elif kind == "distinct": s = step
        elif kind == "even": s = 2 * rng.randint(1, 3 if n <= 1000 else 40)
        else: s = max(1, (n - 2) // 3 - rng.randrange(3))
        s = min(s, n - i)
        for j in range(s):
            par[i + j] = 0 if j == 0 else i + j - 1
        i += s
else:
    half = max(2, n // 2)
    for i in range(1, n):
        if i < half: par[i] = i - 1
        else: par[i] = rng.randrange(half) if kind == "comb" else rng.randrange(i)
    target = half - 1
lab = list(range(2, n + 1))
rng.shuffle(lab)
lab = [1] + lab
out = [0] * (n + 1)
for i in range(1, n):
    out[lab[i]] = lab[par[i]]
if target is None:
    if kind == "path": target = n - 1
    else: target = n - 1 - rng.randrange(min(n, 3))
print(n, lab[target])
print(*out[2:])
