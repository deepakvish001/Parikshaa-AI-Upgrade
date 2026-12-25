import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
ev = []


def pick():
    return rng.randint(1, n)


if kind in ("random", "fewfeuds", "manyfeuds", "merges"):
    share = {"random": 0.4, "fewfeuds": 0.08, "manyfeuds": 0.75, "merges": 0.0}[kind]
    for _ in range(q):
        ev.append((1 if rng.random() < share else 2, pick(), pick()))
elif kind == "repeat":
    k = min(q * 3 // 10, (n - 2) // 2)
    left = list(range(3, 3 + k))
    right = list(range(3 + k, 3 + 2 * k))
    ev = [(1, 1, x) for x in left] + [(1, y, 2) for y in right] + [(1, 1, 2)]
    while len(ev) < q:
        ev.append((2, 1, 2) if rng.random() < 0.5 else (2, 2, 1))
elif kind in ("star", "starrev"):
    k = min(n // 2, q // 2)
    ev = [(1, 1, x) for x in range(2, k + 2)]
    s = k + 2
    last = 1
    while len(ev) < q:
        if s <= n:
            ev.append((2, s, last) if kind == "star" else (2, last, s))
            s += 1
        else:
            ev.append((2, pick(), pick()))
elif kind == "chain":
    ids = list(range(1, n + 1))
    rng.shuffle(ids)
    half = n // 2
    A1, B1 = ids[:half], ids[half:]
    ev = [(2, A1[i], A1[i + 1]) for i in range(len(A1) - 1)][: q // 3]
    ev += [(2, B1[i + 1], B1[i]) for i in range(len(B1) - 1)][: q // 3]
    if A1 and B1 and len(ev) < q:
        ev.append((1, A1[0], B1[0]))
    while len(ev) < q:
        r = rng.random()
        ev.append((2 if r < 0.8 else 1, rng.choice(A1), rng.choice(B1)))
elif kind == "tree":
    block = max(2, n // 8)
    step = 1
    while step < block and len(ev) < q:
        for s in range(1, n + 1, 2 * step):
            if s + step <= n and len(ev) < q:
                if rng.random() < 0.6:
                    ev.append((1, rng.randrange(s, s + step), pick()))
                if len(ev) < q:
                    ev.append((2, s, s + step))
        step *= 2
    while len(ev) < q:
        ev.append((rng.choice((1, 2)), pick(), pick()))
else:
    raise ValueError(kind)
ev = ev[:q]
print(n, len(ev))
for e in ev:
    print(*e)
