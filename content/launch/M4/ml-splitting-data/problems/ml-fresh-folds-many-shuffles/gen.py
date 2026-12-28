import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, r, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "single")
    m = n if big else rng.randint(2, n)
    kk = m if kind == "all" else min(k, m) if big else rng.randint(2, min(k, m))
    rr = r if big else rng.randint(1, r)
    if kind == "single":
        names = list(range(m))
    elif kind == "full":
        names = rng.sample(range(10 ** 6), max(2, m // 8))
    else:
        names = [rng.randint(0, 10 ** 6) for _ in range(rng.randint(1, 4))]
    booth = [rng.choice(names) for _ in range(m)]
    base = {x: rng.randint(0, 900) for x in names}
    packets = [min(1000, base[x] + rng.randint(0, 100)) for x in booth]
    if kind == "equal":
        packets = [base[booth[0]]] * m
    out += ["%d %d %d" % (m, kk, rr), " ".join(map(str, booth)), " ".join(map(str, packets))]
    for _ in range(rr):
        p = list(range(m))
        rng.shuffle(p)
        out.append(" ".join(map(str, p)))
print("\n".join(out))
