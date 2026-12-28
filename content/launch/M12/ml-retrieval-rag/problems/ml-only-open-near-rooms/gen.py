import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, r, q, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        nn, dd, rr, qq, probe, k = n, d, r, q, max(1, r // 8), 20
    else:
        nn, dd, rr, qq = rng.randint(1, n), rng.randint(1, d), rng.randint(1, r), rng.randint(1, q)
        probe, k = rng.randint(1, rr), rng.randint(1, min(nn, 20))
        if kind in ("one", "empty"):
            probe = 1
        if kind == "every":
            probe = rr
    top = 100 if kind in ("full", "wide") else 3 if kind == "tie" else 12
    rooms = [[rng.randint(-top, top) for _ in range(dd)] for _ in range(rr)]
    if kind == "tie" and rr > 1:
        rooms[-1] = list(rooms[0])
    notes = []
    for _ in range(nn):
        if kind in ("full", "wide") and rng.random() < 0.8:
            c = rng.choice(rooms)
            notes.append([max(-100, min(100, x + round(rng.gauss(0, 25)))) for x in c])
        elif kind == "empty":
            c = rooms[0]
            notes.append([max(-100, min(100, x + rng.randint(-1, 1))) for x in c])
        else:
            notes.append([rng.randint(-top, top) for _ in range(dd)])
    asks = [[rng.randint(-top, top) for _ in range(dd)] for _ in range(qq)]
    out.append("%d %d %d %d %d %d" % (nn, dd, rr, qq, probe, k))
    out += [" ".join(map(str, p)) for p in notes + rooms + asks]
print("\n".join(out))
