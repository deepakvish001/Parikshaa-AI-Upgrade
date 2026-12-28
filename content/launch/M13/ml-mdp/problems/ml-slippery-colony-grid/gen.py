import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    h, w = (n, n) if kind == "full" else (rng.randint(1, n), rng.randint(1, n))
    if kind == "strip":
        h, w = (1, w) if rng.random() < 0.5 else (h, 1)
    letters = {"open": "....HD", "walls": "..##HD", "full": ".......#HD", "ends": ".HD"}.get(kind, "....#HD")
    rows = [[rng.choice(letters) for _ in range(w)] for _ in range(h)]
    r, c = rng.randrange(h), rng.randrange(w)
    rows[r][c] = "."
    slip = rng.choice([0, 0.2, 0.5, 1, round(rng.random(), 4)])
    if kind in ("open", "walls", "full"):
        slip = round(rng.uniform(0.1, 0.9), 4)
    asks = [(y, x, a) for y in range(h) for x in range(w) for a in range(4) if rows[y][x] != "#"]
    if kind == "full":
        rng.shuffle(asks)
    hi = 100 if kind == "full" else 9
    out.append("%d %d %.4f %d %d %d %d" % (h, w, slip, rng.randint(-hi, 2), rng.randint(1, hi), rng.randint(-hi, -1), len(asks)))
    out += ["".join(row) for row in rows]
    out += ["%d %d %d" % x for x in asks]
print("\n".join(out))
