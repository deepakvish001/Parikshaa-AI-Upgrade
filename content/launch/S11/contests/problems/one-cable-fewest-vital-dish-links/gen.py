import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, seed2 = A[1], A[2], A[0]
e = []
if kind == "dstar":
    e = [(1, i) for i in range(2, n + 1)] * 2
elif kind in ("path", "pathends", "doubled", "cycle"):
    e = [(i, i + 1) for i in range(1, n)]
elif kind == "star":
    e = [(1, i) for i in range(2, n + 1)]
elif kind in ("broom", "lure"):
    half = max(2, n // 2)
    e = [(i, i + 1) for i in range(1, half)]
    e += [(half, i) for i in range(half + 1, n + 1)] if kind == "broom" else [(i, i + 1) if i > half + 1 else (1, i) for i in range(half, n) if i > half]
    if kind == "lure":
        have = {b for a, b in e} | {1}
        e += [(1, v) for v in range(2, n + 1) if v not in have]
else:
    e = [(rng.randint(1, i - 1) if kind != "deep" else rng.randint(max(1, i - 2), i - 1), i) for i in range(2, n + 1)]
cap = 60000
extra = 0
if kind == "cycle":
    e.append((n, 1))
elif kind in ("random", "deep"):
    extra = rng.randint(0, max(1, n // 6))
elif kind == "dense":
    extra = n
elif kind == "blocks":
    extra = max(1, n // 4)
if kind == "doubled":
    for i in range(1, n):
        if rng.random() < 0.5 and len(e) < cap:
            e.append((i, i + 1) if rng.random() < 0.5 else (i + 1, i))
for _ in range(extra):
    if len(e) >= cap or n < 2:
        break
    a = rng.randint(1, n)
    if kind == "blocks":
        b = min(n, max(1, a + rng.randint(-3, 3)))
    else:
        b = rng.randint(1, n)
    if a != b:
        e.append((a, b))
if kind == "pathends":
    dish = [1, n]
elif kind == "lure":
    half = max(2, n // 2)
    dish = sorted({1, half + 1, n})
    dish = [d for d in dish if d <= n][:2] if n < 4 else [half + 1, n]
else:
    pick = rng.choice(["one", "two", "few", "half", "all"])
    if len(A) > 3:
        pick = A[3]
    k = {"one": 1, "two": 2, "few": rng.randint(2, max(2, min(n, 5))), "half": max(1, n // 2), "all": n}[pick]
    dish = rng.sample(range(1, n + 1), min(k, n))
lab = list(range(1, n + 1))
if kind != "plain":
    rest = lab[1:]
    rng.shuffle(rest)
    lab = [lab[0]] + rest
    if rng.random() < 0.5:
        rng.shuffle(lab)
rng.shuffle(e)
print(n, len(e), len(dish))
print(*[lab[d - 1] for d in dish])
for a, b in e:
    if rng.random() < 0.5:
        a, b = b, a
    print(lab[a - 1], lab[b - 1])
