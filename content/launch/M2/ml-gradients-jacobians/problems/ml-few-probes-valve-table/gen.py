import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (m, n) if kind[:4] == "full" else (rng.randint(1, m), rng.randint(1, n))
    places = set()
    if kind == "fullband":
        for r in range(a):
            for c in range(r - 1, r + 3):
                if 0 <= c < b:
                    places.add((r, c))
    elif kind == "fullrow":
        for c in range(0, b, max(1, b // 280)):
            places.add((a // 2, c))
        for r in range(a):
            places.add((r, rng.randrange(b)))
    elif kind == "fullloose":
        for r in range(a):
            for _ in range(4):
                places.add((r, rng.randrange(b)))
    elif kind == "band":
        width, shift = rng.randint(1, 3), rng.randint(-1, 2)
        for r in range(a):
            for c in range(r - shift, r - shift + width):
                if 0 <= c < b:
                    places.add((r, c))
    elif kind == "blocks":
        size = rng.randint(1, 3)
        places = {(r, c) for r in range(a) for c in range(b) if r // size == c // size and rng.random() < 0.9}
    else:
        share = rng.choice([0.1, 0.25, 0.5]) if kind == "mix" else 2.2 / b
        places = {(r, c) for r in range(a) for c in range(b) if rng.random() < share}
    if not places:
        places.add((rng.randrange(a), rng.randrange(b)))
    order = list(range(b))
    if kind == "blocks":
        rng.shuffle(order)
    places = sorted((r, order[c]) for r, c in places)
    rng.shuffle(places)
    by = [[] for _ in range(b)]
    for r, c in places:
        by[c].append(r)
    used, limit = [set() for _ in range(a)], 1
    for c in range(b):
        g = 0
        while any(g in used[r] for r in by[c]):
            g += 1
        for r in by[c]:
            used[r].add(g)
        limit = max(limit, g + 1)
    out.append("%d %d %d %d" % (a, b, len(places), limit))
    for r, c in places:
        out.append("%d %d %g" % (r, c, 0 if rng.random() < 0.05 else round(rng.uniform(-50, 50), 3 if kind[:4] != "full" else 2)))
print("\n".join(out))
