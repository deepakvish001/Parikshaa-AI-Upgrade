import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
E = []
name = list(range(1, n + 1))
rng.shuffle(name)
if kind == "random" or kind == "loop":
    for _ in range(m):
        if n < 2:
            break
        a, b = sorted(rng.sample(range(n), 2))
        E.append((a, b))
    if kind == "loop" and n > 1:
        E = E[: max(0, m - 1)]
        if E:
            a, b = rng.choice(E)
            E.append((b, a))
        else:
            E = [(0, 1), (1, 0)]
elif kind in ("chain", "gaps", "chainloop"):
    E = [(i, i + 1) for i in range(n - 1)]
    if kind == "gaps":
        for _ in range(min(m, len(E))):
            del E[rng.randrange(len(E))]
    if kind == "chainloop" and n > 1:
        E.append((n - 1, max(0, n - 1 - max(1, m))))
elif kind == "blocks":
    groups, i = [], 0
    while i < n:
        w = 1 if rng.random() < 0.5 else 2
        groups.append(list(range(i, min(n, i + w))))
        i += w
    for g, h in zip(groups, groups[1:]):
        E += [(a, b) for a in g for b in h]
elif kind == "bypass":
    E = [(i, i + 1) for i in range(0, n - 1)]
    cut = set(rng.sample(range(1, n - 1), min(m, max(0, n - 2)))) if n > 2 else set()
    for c in cut:
        E.append((c - 1, c + 1))
        if rng.random() < 0.5 and (c, c + 1) in E:
            E.remove((c, c + 1))
elif kind == "fan":
    E = [(0, i) for i in range(1, n - 1)] + [(i, n - 1) for i in range(1, n - 1)]
elif kind == "ladder":
    half = n // 2
    E = [(i, i + 1) for i in range(half - 1)] + [(i, i + 1) for i in range(half, n - 1)]
rng.shuffle(E)
E = E[:50000]
print(n, len(E))
for a, b in E:
    print(name[a], name[b])
