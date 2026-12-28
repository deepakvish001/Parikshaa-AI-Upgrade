import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, v, q, k, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "twins")
    a, b, c = (n, v, q) if big else (rng.randint(1, n), rng.randint(1, v), rng.randint(1, q))
    top = 50 if kind == "full" else rng.choice([1, 2, 5])
    fill = 0.2 if big else rng.choice([0.2, 0.5, 0.8])
    chance = [min(1.0, fill * rng.choice([0.3, 1, 3])) for _ in range(b)]

    def text():
        return [rng.randint(1, top) if rng.random() < p else 0 for p in chance]

    pool = [text() for _ in range(max(1, a // 4))]
    pages = [list(rng.choice(pool)) if kind in ("tie", "twins") else text() for _ in range(a)]
    asked = [text() for _ in range(c)]
    if kind in ("zero", "twins"):
        for rows in (pages, asked):
            for i in range(len(rows)):
                if rng.random() < (0.3 if kind == "zero" else 0.05):
                    rows[i] = [0] * b
    out.append("%d %d %d %d" % (a, b, c, k if big else rng.randint(1, k)))
    out += [" ".join(map(str, row)) for row in pages + asked]
print("\n".join(out))
