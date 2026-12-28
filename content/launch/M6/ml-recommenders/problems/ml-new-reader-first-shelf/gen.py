import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, books, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for c in range(t):
    if kind in ("full", "tail"):
        r, b = n, books
        k = min(b, 5000)
        m = rng.choice([5, 12, 40])
    else:
        r, b = rng.randint(1, n), rng.randint(1, books)
        k = b if rng.random() < 0.5 else rng.randint(1, b)
        m = {"zero": 0, "huge": rng.randint(200, 1000)}.get(kind, rng.randint(0, 6))
    like = [rng.uniform(1.5, 4.8) for _ in range(b)]
    book, stars = [], []
    for _ in range(r):
        x = int(b * rng.random() ** 3) if kind in ("full", "tail", "mix") else rng.randrange(b)
        book.append(x)
        stars.append(4 if kind == "same" else min(5, max(1, round(rng.gauss(like[x], 0.9)))))
    out += ["%d %d %d %d" % (r, b, m, k), " ".join(map(str, book)), " ".join(map(str, stars))]
print("\n".join(out))
