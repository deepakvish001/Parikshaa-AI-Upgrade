import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    big = kind == "big"
    c, h, w = rng.randint(1, 4), rng.randint(1, size), rng.randint(1, size)
    if big:
        c, h, w = rng.randint(1, 512), rng.randint(size // 2, size), rng.randint(size // 2, size)
    first = (c, h, w)
    q = rng.randint(20, 40) if big else rng.randint(1, 7)
    tail = rng.randint(0, 3)
    if kind == "dense":
        tail = q
    rows = []
    for j in range(q):
        if j >= q - tail:
            rows.append("dense %d %d" % (rng.randint(1, 4096 if big else 12), rng.randint(0, 1)))
            continue
        s = rng.choice([1, 1, 1, 1, 1, 2]) if big else rng.randint(1, 3)
        if rng.random() < (0.2 if kind != "pool" else 0.6):
            k = rng.randint(1, min(h, w, 3))
            rows.append("pool %d %d" % (k, s))
            p = 0
        else:
            p = rng.randint(0, 2)
            k = rng.randint(1, min(min(h, w) + 2 * p, 11 if big else 5))
            c = rng.randint(1, 1024 if big else 8)
            rows.append("conv %d %d %d %d %d" % (c, k, s, p, rng.randint(0, 1)))
        h, w = (h + 2 * p - k) // s + 1, (w + 2 * p - k) // s + 1
    print(*first, len(rows))
    print("\n".join(rows))
