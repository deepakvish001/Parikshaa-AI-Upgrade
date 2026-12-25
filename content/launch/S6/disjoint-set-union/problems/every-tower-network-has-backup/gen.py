import random
import sys

# Other kinds: "deep" is a long path that never finishes. "crowd" leaves dark towers until last.
# "flag" joins a lonely powered tower to a larger dark network. "never" has one tower with no cable.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind in ("deep", "crowd", "flag", "never"):
    cables = []
    if kind == "deep":
        # one long path without union by size, one tower left alone, then the deep end again
        top = min(n - 1, m // 2)
        gens = [top]
        gens += range(top + 1, n)
        cables = [(i + 1, i) for i in range(1, top)]
        cables += [(1, 1)] * (m - len(cables))
    elif kind == "crowd":
        # cables first join powered towers, so there are few networks long before all are powered
        gens = list(range(1, n // 2 + 1))
        cables = [(i, i + 1) for i in range(1, n // 2)]
        rest = list(range(n // 2 + 1, n + 1))
        rng.shuffle(rest)
        cables += [(rng.randint(1, n // 2), t) for t in rest]
    elif kind == "flag":
        # each generator sits in a lonely tower that joins a larger dark network
        size = 5
        blocks = n // size
        gens = [s * size + size for s in range(blocks)]
        gens += range(blocks * size + 1, n + 1)
        for s in range(blocks):
            cables += [(s * size + 1, s * size + i) for i in range(2, size)]
        ends = [(s * size + size, s * size + rng.randint(1, size - 1)) for s in range(blocks)]
        rng.shuffle(ends)
        cables += ends
    else:
        # tower n has no generator and no cable; many cables repeat inside one network
        gens = [1]
        cables = [(1, i) for i in range(2, min(n - 1, 50) + 1)]
        cables += [(rng.randint(1, min(n - 1, 50)), rng.randint(1, min(n - 1, 50))) for _ in range(m - len(cables))]
    cables = cables[:m]
    print(n, len(gens), len(cables))
    print(*gens)
    for c in cables:
        print(*c)
    sys.exit()

if kind == "chain":
    g, gens = 1, [1]
    m = min(m, n - 1)
else:
    g = rng.randint(max(1, n // 3), n) if kind == "many" else rng.randint(1, max(1, n // 4))
    gens = rng.sample(range(1, n + 1), g)
print(n, g, m)
print(*gens)
for i in range(m):
    if kind == "chain":
        print(i + 1, i + 2)
    else:
        print(rng.randint(1, n), rng.randint(1, n))
