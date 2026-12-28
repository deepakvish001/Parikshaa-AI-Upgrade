import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "common")
    m = n if big else rng.randint(1, n)
    v = {"full": 300, "common": 12}.get(kind) or rng.randint(1, 7)
    k = q if big else rng.randint(1, q)
    out.append("%d %d %d" % (m, v, k))
    weight = [1 / (w + 1) for w in range(v)]
    rng.shuffle(weight)
    for _ in range(m):
        c = 18 if kind == "full" else rng.randint(4, 14) if kind == "common" else rng.randint(0, 9)
        if kind == "equal":
            page = [w for w in range(v) if rng.random() < 0.5]
        else:
            page = rng.choices(range(v), weight, k=c)
        out.append(" ".join(map(str, [len(page)] + page)))
    for _ in range(k):
        c = rng.randint(1, 4)
        need = rng.choices(range(v), weight, k=c)
        if kind == "repeat":
            need += need[:2]
        rng.shuffle(need)
        ban = -1 if rng.random() < 0.3 else rng.randrange(v)
        out.append(" ".join(map(str, [ban, len(need)] + need)))
print("\n".join(out))
