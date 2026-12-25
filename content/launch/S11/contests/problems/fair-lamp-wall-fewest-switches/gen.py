import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def out(r, c, notes):
    print(r, c, len(notes))
    for a, b, w in notes:
        print(a, b, w)
if kind in ("sat", "any", "dense"):
    R, k = A[2], A[3]
    r, c = rng.randint(1, R), rng.randint(1, R)
    if kind == "dense":
        r = c = R
    x = [rng.randint(0, 1) for _ in range(r + 1)]
    y = [rng.randint(0, 1) for _ in range(c + 1)]
    notes = []
    for _ in range(k):
        a, b = rng.randint(1, r), rng.randint(1, c)
        notes.append((a, b, rng.randint(0, 1) if kind == "any" else x[a] ^ y[b]))
    out(r, c, notes)
elif kind == "blocks":
    m = A[2]
    notes = []
    for i in range(m):
        notes.append((2 * i + 1, 2 * i + 1, rng.randint(0, 1)))
        notes.append((2 * i + 2, 2 * i + 1, rng.randint(0, 1)))
        notes.append((2 * i + 1, 2 * i + 2, rng.randint(0, 1)))
    out(2 * m, 2 * m, notes)
elif kind in ("grow", "growrow"):
    k = A[2]
    x = rng.randint(0, 1)
    notes = [(1, j, rng.randint(0, 1) if kind == "grow" else 1) for j in range(1, k + 1)]
    if kind == "growrow":
        notes = [(j, 1, w) for _, j, w in notes]
        out(k, 1, notes)
    else:
        out(1, k, notes)
elif kind == "zigzag":
    k = A[2]
    notes = [((i + 2) // 2, (i + 1) // 2 + 1, rng.randint(0, 1)) for i in range(k)]
    m = k // 2 + 2
    if A[3]:
        notes.reverse()
    out(m, m, notes)
elif kind == "bad":
    k = A[2]
    notes = [((i + 2) // 2, (i + 1) // 2 + 1, 0) for i in range(k - 4)]
    m = k // 2 + 3
    notes += [(m - 1, m - 1, 0), (m - 1, m, 0), (m, m - 1, 0), (m, m, 1)]
    out(m, m, notes)
else:  # skew: two large groups with most switches on the leader's side
    k = A[2]
    half = k // 2
    notes = [(1, j, 1) for j in range(1, half + 1)] + [(j, half + 1, 1) for j in range(2, k - half + 2)]
    out(k, half + 1, notes)
