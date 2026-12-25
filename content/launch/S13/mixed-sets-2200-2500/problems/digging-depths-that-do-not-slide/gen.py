import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, K, T, P, kind, big = A[1:8]


def rising(steps):
    out, now = [], 0
    for s in steps:
        now += s
        out.append(max(-10**6, min(10**6, now)))
    return out


rows = []
for i in range(R * C):
    if kind == "deep":
        g = rising([rng.randint(big // 2, big) for _ in range(K)])
    elif kind == "flat":
        g = [big] * K
    elif kind == "jump":
        g = [-rng.randint(0, big // 4) for _ in range(K)]
        g[rng.randrange(K)] = rng.randint(big // 2, big)
        g[-1] = rng.randint(big // 2, big)
    elif kind == "twin":
        g = [0] * K
        g[-1] = big if (i // C + i % C) % 2 else big - rng.choice([0, 1, 2])
        g[0] = big // 3 if K > 1 else g[0]
    elif kind == "loss":
        g = [-rng.randint(1, big) for _ in range(K)]
    elif kind == "strips":
        g = rising([rng.randint(-big, big) + (big if (i % C) % 2 else 0) for _ in range(K)])
    elif kind == "corner":
        g = rising([big if i in (0, R * C - 1) or rng.random() < 0.3 else rng.randint(-big, big // 2) for _ in range(K)])
    else:
        g = [rng.randint(-big, big) for _ in range(K)]
    rows.append(g)
print(R, C, K, T, P)
for g in rows:
    print(*g)
