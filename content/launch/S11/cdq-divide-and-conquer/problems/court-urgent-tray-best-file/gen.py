import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = kind.startswith("big")
V = 100000 if big or kind == "wide" else rng.choice([3, 5, 9])
alive = []
added = 0
out = []
def put():
    global added
    if kind == "bigtie":
        a, b, w = rng.randint(1, V), rng.randint(1, V), rng.randint(99998, 100000)
    elif kind == "bigrise":
        a, b, w = rng.randint(1, 1000), rng.randint(99000, V), min(V, added * 4 + 1)
    elif kind == "same":
        a, b, w = 2, 2, 7
    elif kind == "onew":
        a, b, w = rng.randint(1, V), rng.randint(1, V), 5
    else:
        a, b, w = rng.randint(1, V), rng.randint(1, V), rng.randint(1, V)
    out.append(f"1 {a} {b} {w}")
    added += 1
    alive.append(added)
def ask():
    if kind.startswith("big"):
        out.append(f"3 {rng.randint(V // 2, V)} {rng.randint(1, V // 2 if kind != 'bigrise' else 99000)}")
    elif kind == "same":
        out.append(f"3 {rng.randint(1, 3)} {rng.randint(1, 3)}")
    else:
        out.append(f"3 {rng.randint(1, V)} {rng.randint(1, V)}")
def take(newest=False):
    i = len(alive) - 1 if newest else rng.randrange(len(alive))
    alive[i], alive[-1] = alive[-1], alive[i]
    out.append(f"2 {alive.pop()}")
if kind in ("big", "bigtie"):
    for _ in range(q * 55 // 100):
        put()
    for _ in range(q // 20):
        take()
    while len(out) < q:
        ask()
elif kind == "bigrise":
    for _ in range(q * 2 // 5):
        put()
    while len(out) < q:
        ask()
        if len(out) < q and alive and rng.random() < 0.6:
            take(True)
else:
    heavy = 0.45 if kind == "removes" else 0.25
    while len(out) < q:
        r = rng.random()
        if r < 0.4 or (not alive and r < 0.7):
            put()
        elif r < 0.4 + heavy and alive:
            take()
        else:
            ask()
print(len(out))
print("\n".join(out))
