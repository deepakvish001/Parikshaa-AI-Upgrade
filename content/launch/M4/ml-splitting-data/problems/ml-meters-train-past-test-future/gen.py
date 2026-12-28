import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, top, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "fullwin") else rng.randint(1, n)
    if kind == "same":
        few = [rng.randint(0, top) for _ in range(2)]
        day = [rng.choice(few) for _ in range(m)]
    else:
        day = [rng.randint(0, top) for _ in range(m)]
    if kind == "sorted":
        day.sort()
    last = max(day)
    if kind in ("full", "fullwin"):
        first, horizon, gap = 1, 1, rng.randint(1, 5)
        window = 0 if kind == "full" else top // 3
    elif kind == "wide":
        horizon = rng.randint(max(1, top // 300), max(1, top // 100))
        first, gap, window = rng.randint(0, last), rng.randint(0, top // 20), rng.choice([0, top // 10])
    else:
        first, horizon = rng.randint(0, last), rng.randint(1, 4)
        gap = 0 if kind == "nogap" else rng.randint(0, 3)
        window = 0 if kind == "expand" else rng.randint(1, 5) if kind == "window" else rng.choice([0, 1, 2, 4, 50])
    drift = rng.randint(0, 1)
    use = [min(1000, rng.randint(0, 500) + drift * 500 * d // max(1, top)) for d in day]
    out += ["%d %d %d %d %d" % (m, first, window, gap, horizon), " ".join(map(str, day)), " ".join(map(str, use))]
print("\n".join(out))
