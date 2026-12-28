import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, c, n, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(c)]
for _ in range(c):
    full = kind in ("full", "late")
    m = n if full else rng.randint(1, n)
    k = q if full else rng.randint(1, q)
    window = rng.randint(1, m)
    if kind == "full":
        window = m // 2
    if kind == "loop":
        window = min(m, rng.randint(2, 5))
    names = rng.sample(range(1, 1000001), max(2, m // 3 if kind != "loop" else 3))
    if kind == "loop":
        calls = [names[i % rng.choice([2, 2, 3])] for i in range(m)]
    elif full:
        calls = [rng.randint(1, 1000000) for _ in range(m)]
    else:
        calls = [rng.choice(names) for _ in range(m)]
    top = 1000 if full else 4
    secs = [rng.randint(1, top) for _ in range(m)]
    cost = [rng.randint(0, 40 if full else 3) for _ in range(m)]
    st, sm = sum(secs), sum(cost)
    out.append("%d %d %d" % (m, k, window))
    out += [" ".join(map(str, x)) for x in (calls, secs, cost)]
    for _ in range(k):
        lo = 0.8 if kind == "late" else 0.0
        S = max(1, min(20000, round(m * rng.uniform(lo, 1.3))))
        T = max(1, round(st * rng.uniform(lo, 1.3)))
        M = round(sm * rng.uniform(lo, 1.3))
        R = rng.randint(1, 3)
        if full:
            R = rng.randint(2, 6)
        if kind == "loose":
            S, R = rng.choice([S, 20000]), rng.choice([R, 20000])
            T, M = rng.choice([T, st, st + 5]), rng.choice([M, sm, sm + 5])
        out.append("%d %d %d %d" % (S, T, M, R))
print("\n".join(out))
