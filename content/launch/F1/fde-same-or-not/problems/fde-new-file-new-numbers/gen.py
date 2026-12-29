import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    people = rng.randint(0 if n < 50 else n, n)
    top = max(1, people * 2)
    given = sorted(rng.sample(range(1, top + 1), people))
    rng.shuffle(given)
    size = 2 if n > 50 else 4
    old, last = {}, []
    k = 0
    for number in given:
        group = []
        for _ in range(rng.randint(1, size)):
            k += 1
            key = rng.choice(["shop-", "camp-"]) + str(k)
            old[key] = number
            group.append(key)
        last.append(group)
    groups = [list(g) for g in last]
    changes = {"calm": 0.1, "split": 0.8, "join": 0.4, "mix": 0.4}[kind]
    if kind in ("split", "mix"):
        out = []
        for g in groups:
            if len(g) > 1 and rng.random() < changes:
                cut = len(g) // 2 if rng.random() < 0.5 else rng.randint(1, len(g) - 1)
                out += [g[:cut], g[cut:]]
            else:
                out.append(g)
        groups = out
    if kind in ("join", "mix") or rng.random() < 0.3:
        rng.shuffle(groups)
        out = []
        for g in groups:
            if out and rng.random() < changes and len(out[-1]) < 40:
                out[-1] += g
            else:
                out.append(g)
        groups = out
    if groups:
        for key in list(old):
            if rng.random() < 0.1:
                for g in groups:
                    if key in g:
                        g.remove(key)
    groups = [g for g in groups if g]
    for _ in range(rng.randint(0, 2 + n // 10)):
        k += 1
        key = "camp-" + str(k)
        if groups and rng.random() < 0.5:
            rng.choice(groups).append(key)
        else:
            groups.append([key])
    rng.shuffle(groups)
    free = max(old.values(), default=0) + rng.choice([1, 1, 2, 7])
    print(json.dumps({"old": old, "groups": groups[:300], "next_number": free}))
