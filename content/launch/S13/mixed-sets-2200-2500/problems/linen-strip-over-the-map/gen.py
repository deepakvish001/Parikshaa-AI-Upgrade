import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, lim = A[1], A[2], A[3]
top = A[4] if len(A) > 4 else 10
share = A[5] if len(A) > 5 else rng.choice([20, 35, 50, 70, 90])
spots = set()


def put(x, y):
    if -500 <= x <= 500 and -500 <= y <= 500 and len(spots) < n:
        spots.add((x, y))


tries = 0
while len(spots) < n:
    tries += 1
    r = lambda: rng.randint(-lim, lim)
    if tries > 60 * n:
        put(r(), r()) if tries < 90 * n else put(rng.randint(-500, 500), rng.randint(-500, 500))
    elif kind == "line":
        t = r()
        put(t, t // 2 if tries % 5 else r())
    elif kind == "rows":
        put(r(), rng.choice([-lim, 0, lim]))
    elif kind == "columns":
        put(rng.choice([-lim, 1, lim]), r())
    elif kind == "ring":
        x = r()
        put(x, rng.choice([-1, 1]) * int(max(0, lim * lim - x * x) ** 0.5))
    elif kind == "clusters":
        c = rng.choice([(-lim, -lim // 2), (lim // 2, lim), (lim, -lim)])
        put(c[0] + rng.randint(-3, 3), c[1] + rng.randint(-3, 3))
    elif kind == "corner":
        put(rng.choice([-500, 500]) + rng.randint(-2, 2) * rng.randint(0, 1), rng.choice([-500, 500]) + rng.randint(-2, 2))
    elif kind == "valley":
        x = r()
        put(x, x * x // (lim or 1) - lim)
    elif kind == "core":
        far = rng.random() < 0.4
        put(*((rng.choice([-lim, lim]), r()) if far else (rng.randint(-lim // 4, lim // 4), r() // 8)))
    else:
        put(r(), r())
spots = list(spots)
rng.shuffle(spots)
gold = [rng.randint(1, top) for _ in spots]
if kind == "core":
    gold = [top if abs(x) <= lim // 4 else 1 for x, y in spots]
need = max(1, sum(gold) * share // 100)
if share == 100:
    need = sum(gold)
if share == 0:
    need = max(gold) + 1 if n > 1 else 1
print(n, need)
for (x, y), v in zip(spots, gold):
    print(x, y, v)
