import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, s, c, kind = A[0], A[1], A[2], A[3], A[4], A[5]
T = {1: 12.706, 2: 4.303, 3: 3.182, 4: 2.776, 5: 2.571, 6: 2.447, 7: 2.365, 8: 2.306, 9: 2.262, 10: 2.228, 12: 2.179, 15: 2.131, 20: 2.086, 30: 2.042, 40: 2.021, 60: 2.0, 120: 1.98}
out = [str(t)]
for _ in range(t):
    big = kind == "full"
    k = m if big else rng.randint(2, m)
    n = s if big else rng.randint(1, s)
    listed = [1] + [d for d in sorted(T) if d > 1 and rng.random() < 0.6]
    spread = rng.choice([30, 200, 600])
    ease = [rng.gauss(0, spread) for _ in range(n)]
    lost = 0.5 if kind == "crash" else 0.1
    rows = []
    for _ in range(k):
        level = 7000 + rng.gauss(0, 60)
        own = rng.choice([5, 20, 60])
        if kind == "tiny":
            row = [rng.randint(0, 4) for _ in range(n)]
        else:
            row = [min(10000, max(0, round(level + e + rng.gauss(0, own)))) for e in ease]
        if kind == "flat":
            row = [7000 + 10 * j for j in range(n)]
            step = rng.randint(-2, 2)
            row = [v + step for v in row]
        row = [None if rng.random() < lost else v for v in row]
        if all(v is None for v in row):
            row[rng.randrange(n)] = 7000 + rng.randint(0, 9)
        rows.append(row)
    claims = []
    want = c if big else rng.randint(1, c)
    for _ in range(4 * want):
        if len(claims) == want:
            break
        a, b = rng.sample(range(k), 2)
        d = [p - q for p, q in zip(rows[a], rows[b]) if p is not None and q is not None]
        if len(d) > 1 and len(set(d)) > 1:
            g = sum(d) / len(d)
            sd = (sum((v - g) ** 2 for v in d) / (len(d) - 1)) ** 0.5
            h = T[max(x for x in listed if x < len(d))] * sd / len(d) ** 0.5
            if abs(abs(g) - h) < 0.0001:
                continue
        claims.append((a, b))
    if not claims:
        rows[0] = [5] * n
        rows[1] = [3] * n
        claims = [(0, 1)]
    out.append("%d %d %d %d" % (k, n, len(listed), len(claims)))
    out.append(" ".join(map(str, listed)))
    out.append(" ".join("%.3f" % T[d] for d in listed))
    out += [" ".join("x" if v is None else str(v) for v in row) for row in rows]
    out += ["%d %d" % p for p in claims]
print("\n".join(out))
