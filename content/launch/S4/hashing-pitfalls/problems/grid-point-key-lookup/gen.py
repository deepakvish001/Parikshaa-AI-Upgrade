# Args: seed n q maxv mode. Prints one test: "n q", n points "x y", q queries "x y".
# Size note: the statement allows n, q up to 5 * 10^4 and |x|, |y| up to 10^9. A point with 2 full
# coordinates takes up to 23 bytes, so 10^5 such lines would pass the 900 KB test cap. The tests with
# n = q = 5 * 10^4 use maxv <= 99 (at most 7 bytes per line); the tests with coordinates near 10^9 use
# n + q up to 3.4 * 10^4.
# About half of the queries are points from the list; the rest are near misses or random points.
# Modes:
#   random   - points uniform in -maxv..maxv; queries: list points, swapped / sign-flipped points, random
#   collide32- adds query points that are NOT in the list but get the same key as a list point when
#              (x + OFF) * W + (y + OFF) is computed in 32-bit int (OFF = 10^9, W = 2 * 10^9 + 1)
#   concat   - adds pairs like (12, 3) in the list and (1, 23) as a query: the same digits glued together
#   negwrap  - adds (x, y) with y < 0 in the list and (x - 1, y + 10^9 + 1) as a query: the same
#              key for x * (10^9 + 1) + y when the negative y is not shifted
#   all      - collide32 + concat + negwrap traps together
#   dup      - the list repeats a few points many times
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LIM = 10**9
OFF, W = 10**9, 2 * 10**9 + 1


def rnd():
    return (rng.randint(-maxv, maxv), rng.randint(-maxv, maxv))


def key32(x, y):
    return ((x + OFF) * W + (y + OFF)) % (1 << 32)


def collide32():
    # a list point P and a query point Q != P with the same 32-bit key
    while True:
        x1, y1 = rng.randint(-LIM, LIM), rng.randint(-LIM, LIM)
        x2 = rng.randint(-LIM, LIM)
        r = (key32(x1, y1) - (x2 + OFF) * W) % (1 << 32)
        y2 = r - OFF
        if -LIM <= y2 <= LIM and (x2, y2) != (x1, y1):
            return (x1, y1), (x2, y2)


def concat():
    while True:
        L = rng.randint(2, 9)
        s = str(rng.randint(1, 9)) + "".join(str(rng.randint(0, 9)) for _ in range(L - 1))
        i, j = rng.sample(range(1, L), 2) if L > 2 else (1, 1)
        if i == j:
            continue
        a, b = s[:i], s[i:]
        c, d = s[:j], s[j:]
        if (len(b) > 1 and b[0] == "0") or (len(d) > 1 and d[0] == "0"):
            continue
        sx = -1 if rng.random() < 0.3 else 1
        p, qq = (sx * int(a), int(b)), (sx * int(c), int(d))
        if p != qq and all(abs(v) <= LIM for v in p + qq):
            return p, qq


def negwrap():
    x = rng.randint(-LIM + 1, LIM)
    y = rng.randint(-LIM, -1)
    return (x, y), (x - 1, y + LIM + 1)


pts, qs, traps = [], [], []
k = 0
if mode in ("collide32", "concat", "negwrap", "all"):
    k = max(1, min(n, q) // 4)
    makers = {"collide32": [collide32], "concat": [concat], "negwrap": [negwrap],
              "all": [collide32, concat, negwrap]}[mode]
    for i in range(k):
        p, qq = makers[i % len(makers)]()
        pts.append(p)
        traps.append(qq)
if mode == "dup":
    base = [rnd() for _ in range(max(1, n // 50))]
    while len(pts) < n:
        pts.append(rng.choice(base))
while len(pts) < n:
    pts.append(rnd())
pset = set(pts)
traps = [t for t in traps if t not in pset]
qs.extend(traps[:q])
while len(qs) < q:
    r = rng.random()
    if r < 0.5:
        qs.append(rng.choice(pts))
    elif r < 0.75:
        x, y = rng.choice(pts)
        qs.append(rng.choice([(y, x), (-x, y), (x, -y), (x + 1, y), (x, y - 1)]))
    else:
        qs.append(rnd())
qs = [(max(-LIM, min(LIM, x)), max(-LIM, min(LIM, y))) for x, y in qs]
rng.shuffle(pts)
rng.shuffle(qs)
lines = [f"{n} {q}"] + [f"{x} {y}" for x, y in pts] + [f"{x} {y}" for x, y in qs]
print("\n".join(lines))
