import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Extra modes (the third argument):
# "pull": "at most" rules drag earlier flights late; "slow-clash": a long loop that gains one minute;
# "tight": harmless loops and windows met exactly; "one-late": one window short by a minute; "selfrule": u = v.
if A[3] in ("pull", "slow-clash", "tight", "one-late", "selfrule"):
    n, m, mode = A[1], A[2], A[3]
    order = list(range(1, n + 1))
    rng.shuffle(order)
    gaps = [rng.randint(0, 1000) for _ in range(n - 1)]
    at = [0]
    for g in gaps:
        at.append(at[-1] + g)
    ready = [0] * n
    last = [10**9] * n
    rows = [(1, order[i], order[i + 1], gaps[i]) for i in range(n - 1)]
    if mode == "pull":
        ready[order[-1] - 1] = at[-1] + rng.randint(1000, 10**6)
        rows += [(2, order[i], order[i + 1], gaps[i]) for i in range(n - 1)]
    elif mode == "slow-clash":
        rows.append((2, order[0], order[-1], at[-1] - 1))
    elif mode == "tight":
        rows += [(2, order[i], order[i + 1], gaps[i]) for i in range(n - 1)]
        for i in range(n):
            last[order[i] - 1] = at[i]
    elif mode == "one-late":
        for i in range(n):
            last[order[i] - 1] = at[i]
        last[order[-1] - 1] -= 1
    else:
        rows += [(rng.choice((1, 2)), u, u, 0) for u in rng.sample(order, 300)]
        rows += [(2, u, u, rng.randint(0, 1000)) for u in rng.sample(order, 300)]
    rng.shuffle(rows)
    print(n, len(rows))
    print(*ready)
    print(*last)
    for r in rows:
        print(*r)
    sys.exit()

n, m, kind = A[1], A[2], A[3]
ready, last, rows = [], [], []
if kind == "tiny":
    ready = [rng.randint(0, 3) for _ in range(n)]
    last = [a + rng.randint(1, 5) for a in ready]
    for _ in range(m):
        rows.append((rng.choice((1, 1, 2)), rng.randint(1, n), rng.randint(1, n), rng.randint(0, 3)))
elif kind == "chain":
    ready = [0] * n
    last = [10**9] * n
    for i in range(n - 1, 0, -1):
        rows.append((1, i, i + 1, 900000))
    while len(rows) < m:
        i = rng.randint(1, n - 1)
        rows.append((2, i, i + 1, 1000000))
else:
    base = [rng.randint(0, 10**6) for _ in range(n)]
    ready = [rng.randint(0, x) if rng.random() < 0.3 else 0 for x in base]
    last = [x + rng.randint(0, 10**6) for x in base]
    for _ in range(m):
        u, v = rng.randint(1, n), rng.randint(1, n)
        gap = base[v - 1] - base[u - 1]
        if gap >= 0 and rng.random() < 0.6:
            rows.append((1, u, v, min(10**6, rng.randint(max(0, gap - 1000), gap))))
        else:
            rows.append((2, u, v, min(10**6, max(0, gap) + rng.randint(0, 1000))))
print(n, len(rows))
print(*ready)
print(*last)
for r in rows:
    print(*r)
