import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, span, size, kind = A[1], A[2], A[3], A[4]
have = {}
full = []
spot = {}
lines = []
for step in range(q):
    t = rng.randint(1, span)
    k = rng.randint(1, size)
    if kind == "mixed" or kind == "removals":
        chance = 0.4 if kind == "mixed" else (0.1 if step < q // 2 else 0.9)
        if full and rng.random() < chance:
            t = full[rng.randrange(len(full))]
            k = -rng.randint(1, have[t])
    elif kind == "huge":
        t = step + 1
        k = 10**9
    elif kind == "distinct":
        t = step * 2 + 1
        k = rng.randint(1, 3)
    elif kind == "backwards":
        t = 10**9 - 2 * step
        k = 3
    elif kind == "spread":
        t = 1 + step * 20000
        k = size
    elif kind == "one":
        t = 10**9
        k = 10**9 if step % 3 != 2 else -(10**9)
    have[t] = have.get(t, 0) + k
    if have[t] > 0 and t not in spot:
        spot[t] = len(full)
        full.append(t)
    elif have[t] == 0 and t in spot:
        at = spot.pop(t)
        moved = full.pop()
        if moved != t:
            full[at] = moved
            spot[moved] = at
    lines.append((t, k))
print(q)
for t, k in lines:
    print(t, k)
