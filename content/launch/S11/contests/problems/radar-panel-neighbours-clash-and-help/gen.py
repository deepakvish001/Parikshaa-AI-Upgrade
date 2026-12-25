import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if not kind.startswith("big"):
    while True:
        h, w = rng.randrange(1, 6), rng.randrange(1, 8)
        if h * w <= 14:
            break
    if kind in ("square", "neg", "chain"):
        h, w = rng.choice([(3, 4), (4, 3), (2, 7), (2, 6), (3, 3)])
    if kind == "line":
        h, w = rng.choice([(1, rng.randrange(2, 13)), (rng.randrange(2, 13), 1)])
    top = rng.choice([3, 10, 1000])
    P, Q = rng.randrange(top + 1), rng.randrange(top + 1)
    v = [rng.randrange(-top, top + 1) for _ in range(h * w)]
    if kind == "neg":
        Q = top
        P = rng.randrange(top // 3 + 1)
        v = [-rng.randrange(1, 2 * Q) if rng.random() < 0.8 else rng.randrange(top + 1) for _ in v]
        v = [max(x, -1000) for x in v]
    if kind in ("plus", "chain"):
        v = [rng.randrange(1, top + 1) for _ in v]
        P = rng.randrange(top // 2, top + 1)
    if kind == "nobonus":
        Q = 0
    if kind == "nopen":
        P = 0
    if kind == "flat":
        v = [rng.choice([0, 1, top])] * (h * w)
else:
    h = w = 40
    P, Q = rng.randrange(100, 1001), rng.randrange(100, 1001)
    v = [rng.randrange(-1000, 1001) for _ in range(h * w)]
    if kind == "bigneg":
        P = rng.randrange(0, 200)
        Q = 1000
        v = [-rng.randrange(700, 1001) for _ in v]
    elif kind == "bigplus":
        P, Q = 1000, rng.choice([0, 300, 1000])
        v = [rng.randrange(600, 1001) for _ in v]
    elif kind == "bigfree":
        P, Q = 0, 1000
        v = [rng.randrange(-1000, 1001) for _ in v]
    elif kind == "bigtop":
        P, Q = 1000, 1000
        v = [rng.choice([-1000, 1000]) for _ in v]
    elif kind == "bigstripe":
        P, Q = 500, 500
        v = [(1000 if (i // w) % 2 == 0 else -rng.randrange(0, 1001)) for i in range(h * w)]
    elif kind == "bigcheck":
        P, Q = 900, 400
        v = [rng.randrange(0, 1001) if (i // w + i % w) % 2 == 0 else rng.randrange(-200, 900) for i in range(h * w)]
    elif kind == "bigend":
        P, Q = 700, 700
        v = [-rng.randrange(1, 1000) for _ in v]
        for i in range(w):
            v[i] = 1000
    elif kind == "bigthin":
        h, w = rng.choice([(2, 40), (40, 2), (1, 40), (40, 40)])
        v = [rng.randrange(-300, 301) for _ in range(h * w)]
        P, Q = 200, 200
print(h, w, P, Q)
for r in range(h):
    print(*v[r * w:(r + 1) * w])
