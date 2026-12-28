import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "wide":
        B, C, m = 1, 20000, q
        rows = [[rng.randint(0, 50000) if rng.random() < 0.7 else rng.randint(0, 40) for _ in range(5)] for _ in range(m)]
    elif kind == "deep":
        B, C, m = 2, 9000, q
        base = [rng.randint(0, 9) for _ in range(3000)]
        rows = []
        for _ in range(m):
            cut = rng.randint(1000, 2000)
            rows.append(base[:cut] + [rng.randint(0, 9) for _ in range(rng.randint(1, 1000))])
    else:
        m = rng.randint(1, q)
        B, C, words, longest = rng.randint(1, 3), rng.randint(1, 8), 2, 5
        if kind == "tiny":
            C = rng.randint(1, 3)
        if kind == "roomy":
            C, words = rng.randint(8, 25), 3
        if kind == "single":
            B, longest = 1, 7
        rows = []
        for _ in range(m):
            if rows and rng.random() < 0.6:
                row = list(rng.choice(rows))
                row = row[:rng.randint(1, len(row))]
            else:
                row = []
            row += [rng.randint(1, words) for _ in range(rng.randint(0 if row else 1, longest * B))]
            rows.append(row[:12 * B])
    out.append("%d %d %d" % (m, B, C))
    out += ["%d %s" % (len(r), " ".join(map(str, r))) for r in rows]
print("\n".join(out))
