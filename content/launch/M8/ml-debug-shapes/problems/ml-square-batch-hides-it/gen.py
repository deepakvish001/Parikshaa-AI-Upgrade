import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for k in range(t):
    m, w = (n, d) if kind == "full" else (rng.randint(2, n), rng.randint(1, d))
    if kind == "square":
        w = m = rng.randint(2, min(n, 16))
    rows = []
    for _ in range(m):
        big = rng.choice([1, 5, 30, 100])
        if kind == "tiny":
            big = 1
        rows.append([rng.randint(-big, big) for _ in range(w)])
        if kind in ("plus", "full"):
            rows[-1] = [abs(v) for v in rows[-1]]
    if kind == "copies":
        base = [rng.randint(-9, 9) for _ in range(w)]
        for i in range(0, m, 2):
            f = rng.randint(1, 11)
            rows[i] = [f * v for v in base]
    if kind == "even" and k % 2 == 0:
        base = [rng.randint(1, 9) for _ in range(w)]
        for i in range(m):
            rng.shuffle(base)
            rows[i] = [v * rng.choice([1, -1]) for v in base]
    out.append("%d %d" % (m, w))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
