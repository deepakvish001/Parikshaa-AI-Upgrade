import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, s, c, q, k, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7], A[8]
out = [str(t)]
full = kind == "full"
for _ in range(t):
    pick = lambda top: top if full else rng.randint(1, top)
    n0, m0, s0, c0, q0 = pick(n), pick(m), pick(s), pick(c), pick(q)
    k0 = k if full else rng.randint(1, min(k, n0))
    big = {"small": 9, "ties": 1, "far": 40, "copies": 6, "full": 700, "near": 200}[kind]
    noise = {"small": 6, "ties": 1, "far": 60, "copies": 3, "full": 60, "near": 25}[kind]
    books = [[[rng.randint(-big, big) for _ in range(s0)] for _ in range(c0)] for _ in range(m0)]
    notes = []
    for _ in range(n0):
        if kind == "copies" and notes and rng.random() < 0.5:
            notes.append(rng.choice(notes))
        else:
            spread = noise * rng.choice([0, 1, 3]) if kind == "far" else noise
            notes.append([x + rng.randint(-spread, spread) for j in range(m0) for x in rng.choice(books[j])])
    asks = []
    for _ in range(q0):
        if kind == "far" and rng.random() < 0.6:
            asks.append([x + rng.randint(-2, 2) for j in range(m0) for x in rng.choice(books[j])])
        else:
            asks.append([x + rng.randint(-noise, noise) for x in rng.choice(notes)])
    out.append("%d %d %d %d %d %d" % (n0, m0, s0, c0, q0, k0))
    out += [" ".join(map(str, w)) for b in books for w in b]
    out += [" ".join(map(str, r)) for r in notes + asks]
print("\n".join(out))
