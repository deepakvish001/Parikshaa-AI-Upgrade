import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "last")
    v = V if full else rng.randint(2, V)
    m = n if full else rng.randint(0, n)
    sizes = [0] * (v - 1)
    if kind == "last":
        for i in range(v - 1):
            sizes[i] = 4
        sizes[-1] = m - 4 * (v - 2)
    else:
        for _ in range(m):
            sizes[rng.randrange(v - 1)] += 1
    K = rng.randint(1, 60) if not full else rng.randint(10, 30)
    gate = rng.choice([0, K, K // 2, rng.randint(0, 60)]) if kind != "far" else 400
    skill = [rng.gauss(0, 1) + 0.1 * i for i in range(v)]
    out += ["%d %d %d %d" % (v, m, K, gate), " ".join(map(str, sizes))]
    for i in range(1, v):
        for _ in range(sizes[i - 1]):
            a = i if rng.random() < 0.5 else rng.randint(0, i)
            b = rng.randint(0, i - 1)
            if b >= a:
                b += 1
            if kind == "pair" and rng.random() < 0.8:
                a, b = i, i - 1
            if rng.random() < 0.5:
                a, b = b, a
            r = 1 if kind == "draw" or rng.random() < 0.2 else 2 if skill[a] + rng.gauss(0, 1) > skill[b] else 0
            if kind == "far":
                r = 2 if a > b else 0
            out.append("%d %d %d" % (a, b, r))
print("\n".join(out))
