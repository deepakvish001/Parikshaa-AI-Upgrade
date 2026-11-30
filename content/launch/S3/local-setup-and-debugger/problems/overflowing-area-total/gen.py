# Args: seed n q mode qmode [k]. Prints one test: "n q", n lines "w h", then q queries.
# Side modes (every test keeps the sum of all areas at most 4*10^18: each field gets an equal
# share of that budget, cap = 4*10^18 // n):
#   random - w from 1..k (default 10^9), h from 1..min(k, cap // w)
#   small  - w and h from 1..k (default 9), so a test with 10^5 fields stays under 1 MiB
#   big    - every side at least 46341, so every area passes 2^31 and w * h breaks in int
#   huge   - k fields (default 3) of about 10^9 by 10^9, the rest from 1..9: the totals pass 2^62
#   tie    - sides from {1, 2, 3, 4, 6, 12}: many equal areas, so an A equal to an area is common
# Query modes:
#   mix    - type 1 and type 2 at random
#   sum    - only type 1 (half of them over the whole row 1..n)
#   count  - only type 2
#   full   - only type 1 over the whole row 1..n
# A for type 2 is an existing area, 1 above or below one, a random value, 1 or 10^18.
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
qmode = args[4] if len(args) > 4 else "mix"
k = int(args[5]) if len(args) > 5 else None
rng = random.Random(seed)
SIDE, LIMIT, AMAX = 10**9, 4 * 10**18, 10**18
cap = LIMIT // n

fields = []
if mode == "small":
    for _ in range(n):
        fields.append((rng.randint(1, k or 9), rng.randint(1, k or 9)))
elif mode == "tie":
    vals = [1, 2, 3, 4, 6, 12]
    for _ in range(n):
        fields.append((rng.choice(vals), rng.choice(vals)))
elif mode == "huge":
    big = min(k or 3, n)
    where = set(rng.sample(range(n), big))
    for i in range(n):
        if i in where:
            fields.append((SIDE - rng.randint(0, 1000), SIDE - rng.randint(0, 1000)))
        else:
            fields.append((rng.randint(1, 9), rng.randint(1, 9)))
elif mode == "big":
    for _ in range(n):
        w = rng.randint(46341, SIDE)
        top = min(SIDE, cap // w)
        h = rng.randint(46341, top) if top >= 46341 else max(1, top)
        fields.append((w, h))
else:
    for _ in range(n):
        w = rng.randint(1, min(k or SIDE, SIDE))
        h = rng.randint(1, max(1, min(k or SIDE, cap // w)))
        fields.append((w, h))

areas = [w * h for w, h in fields]
assert sum(areas) <= LIMIT
top = max(areas)
lines = [f"{n} {q}"] + [f"{w} {h}" for w, h in fields]
for _ in range(q):
    kind = {"sum": 1, "full": 1, "count": 2}.get(qmode) or rng.choice((1, 2))
    if kind == 1:
        if qmode == "full" or (qmode == "sum" and rng.random() < 0.5):
            l, r = 1, n
        else:
            l = rng.randint(1, n)
            r = rng.randint(l, n)
        lines.append(f"1 {l} {r}")
    else:
        x = rng.random()
        a = rng.choice(areas)
        if x < 0.4:
            A = a
        elif x < 0.6:
            A = a + 1
        elif x < 0.75:
            A = a - 1
        elif x < 0.9:
            A = rng.randint(1, top)
        elif x < 0.95:
            A = 1
        else:
            A = AMAX
        lines.append(f"2 {min(max(A, 1), AMAX)}")
print("\n".join(lines))
