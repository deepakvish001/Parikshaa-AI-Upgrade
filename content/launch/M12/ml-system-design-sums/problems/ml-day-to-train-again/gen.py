import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "bumpy") else rng.randint(1, n)
    start = rng.randint(0, 6) if m < 50 else rng.randint(0, 60)
    limit = rng.randint(0, 5) if m < 50 else 40
    gap = rng.randint(1, 4) if m < 50 else rng.randint(2, 9)
    top = {"tie": 2, "mix": 9, "wild": 9, "full": 30, "bumpy": 1000}[kind]
    if kind in ("wild", "bumpy"):
        loss = [rng.randint(0, top) for _ in range(m + start)]
    else:
        loss, x = [], rng.randint(0, 2)
        for _ in range(m + start):
            loss.append(min(1000, x))
            x += rng.randint(0, 1 if kind == "tie" else 3)
    load = [rng.randint(0, {"tie": 1, "full": 1000, "bumpy": 1000}.get(kind, 5)) for _ in range(m)]
    roof = {"tie": 3, "mix": 60, "wild": 25, "full": 200000, "bumpy": 900000}[kind]
    price = [rng.randint(0, roof) for _ in range(m)]
    out += ["%d %d %d %d" % (m, start, limit, gap)] + [" ".join(map(str, v)) for v in (loss, load, price)]
print("\n".join(out))
