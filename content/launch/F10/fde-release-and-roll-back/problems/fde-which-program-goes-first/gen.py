import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
BASE = ["clock", "fares", "screens", "gates", "passes", "printer", "cards", "reports", "voice", "adverts"]
names = BASE + [b + "-" + str(k) for k in range(2, 7) for b in BASE]
print(t)
for _ in range(t):
    k = rng.randint(1, n)
    pool = rng.sample(names[:max(10, n + 6)], min(max(10, n + 6), k + 4))
    order, outside = pool[:k], pool[k:]
    installed, release = {}, {}
    for p in outside:
        if rng.random() < 0.8:
            installed[p] = [1, rng.randint(7, 12), 0]
    for p in order:
        old = [1, rng.randint(7, 12), rng.randint(0, 2)]
        if rng.random() < 0.8:
            installed[p] = old
        release[p] = {"version": [1, old[1] + rng.randint(1, 3), 0], "needs": {}}
    dense = 0.5 if n <= 8 else 5.0 / n
    for i, p in enumerate(order):
        for j, q in enumerate(order):
            if i == j or rng.random() > dense:
                continue
            back = j > i
            if back and kind == "order":
                continue
            if kind == "chain" and not back and j != i - 1:
                continue
            new = release[q]["version"]
            has = installed.get(q)
            if back and has and rng.random() < (0.93 if kind != "circle" else 0.6):
                need = [has[0], rng.randint(max(0, has[1] - 3), has[1]), 0]
            elif back and rng.random() < (0.9 if kind != "circle" else 0.5):
                continue
            else:
                need = new if rng.random() < 0.7 else [1, max(0, new[1] - 1), rng.randint(0, 2)]
            release[p]["needs"][q] = need
        if outside and rng.random() < 0.3:
            q = rng.choice(outside)
            if q in installed and rng.random() < 0.97:
                release[p]["needs"][q] = [1, rng.randint(5, installed[q][1]), 0]
            elif kind == "missing" or rng.random() < 0.1:
                release[p]["needs"][q] = [1, 13, 0]
    if kind == "missing" and rng.random() < 0.6 and k > 1:
        p, q = rng.sample(order, 2)
        release[p]["needs"][q] = [1, release[q]["version"][1] + 1, 0]
    s = lambda v: ".".join(map(str, v))
    keys = list(release)
    rng.shuffle(keys)
    print(json.dumps({"release": {p: {"version": s(release[p]["version"]), "needs": {q: s(v) for q, v in release[p]["needs"].items()}} for p in keys}, "installed": {p: s(v) for p, v in installed.items()}}))
