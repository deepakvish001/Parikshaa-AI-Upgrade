import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
m = rng.randint(1, max(1, n // 3))
if kind == "solo":
    squad = [0] * n
    m = rng.choice([0, 2]) if n >= 2 else 0
elif kind == "one":
    m = 1
    squad = [1] * n
elif kind == "pairs":
    m = max(1, n // 2)
    squad = [min(i // 2 + 1, m) for i in range(n)]
    rng.shuffle(squad)
elif kind == "halves":
    m = 2 if n >= 2 else 1
    squad = [rng.randint(1, m) for _ in range(n)]
else:
    squad = [rng.randint(0, m) for _ in range(n)]
block = {}
for p in range(1, n + 1):
    block.setdefault(squad[p - 1] or -p, []).append(p)
groups = list(block.values())
rng.shuffle(groups)
line = []
for g in groups:
    rng.shuffle(g)
    line += g
if kind == "tangled":
    line = list(range(1, n + 1))
    rng.shuffle(line)
rules = []
if n >= 2:
    if kind in ("chain", "chaincycle", "solochain"):
        if kind == "solochain":
            squad = [0] * n
            line = list(range(n, 0, -1))
        rules = [(line[i], line[i + 1]) for i in range(min(n - 1, k))]
        rng.shuffle(rules)
        if kind == "chaincycle":
            rules.append((line[-1], line[0]))
    elif kind == "random":
        rules = [tuple(rng.sample(range(1, n + 1), 2)) for _ in range(k)]
    else:
        for _ in range(k):
            i, j = sorted(rng.sample(range(n), 2))
            rules.append((line[i], line[j]))
        if kind == "incycle" and rules:
            same = [g for g in groups if len(g) > 1]
            if same:
                g = rng.choice(same)
                rules += [(g[0], g[1]), (g[1], g[0])]
print(n, m, len(rules))
print(*squad)
for a, b in rules:
    print(a, b)
