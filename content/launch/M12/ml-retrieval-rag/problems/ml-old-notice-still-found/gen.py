import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, q, k, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
full = kind == "full"
for _ in range(t):
    m = n if full else rng.randint(1, n)
    dd = d if full else rng.randint(1, d)
    qq = q if full else rng.randint(1, q)
    kk = k if full else rng.randint(1, k)
    big = 1000 if full else (1 if kind == "ties" else 6)
    each = {"old": 6, "full": 3, "gone": 2, "ties": 2, "single": 1, "back": 4}[kind]
    names = rng.sample(range(1, 1000001 if full else 5 * m + 2), max(1, (m + each - 1) // each))
    owner = [names[i % len(names)] for i in range(m)]
    versions = {}
    rows = []
    for name in owner:
        used = versions.setdefault(name, set())
        v = rng.randint(1, 1000000 if full else 4 * each + 4)
        while v in used:
            v = rng.randint(1, 1000000 if full else 4 * each + 4)
        used.add(v)
        g = 1 if rng.random() < {"old": 0.1, "full": 0.2, "gone": 0.7, "ties": 0.2, "single": 0.3, "back": 0.45}[kind] else 0
        rows.append([name, v, g] + [rng.randint(-big, big) for _ in range(dd)])
    rng.shuffle(rows)
    out.append("%d %d %d %d" % (m, dd, qq, kk))
    out += [" ".join(map(str, r)) for r in rows]
    out += [" ".join(str(rng.randint(-big, big)) for _ in range(dd)) for _ in range(qq)]
print("\n".join(out))
