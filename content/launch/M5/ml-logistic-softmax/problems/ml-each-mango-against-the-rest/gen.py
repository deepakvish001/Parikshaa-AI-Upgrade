import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, K, steps, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, c, k, m, s = n, d, K, n // 4, steps
    else:
        a, c, k, m, s = rng.randint(2, n), rng.randint(1, d), rng.randint(2, K), rng.randint(2, 6), rng.randint(1, steps)
        if a == c:
            a += 1
    rate = rng.choice([0.1, 0.3, 0.5] if kind == "full" else [0.1, 0.5, 1])
    centre = [[rng.gauss(0, 2) for _ in range(c)] for _ in range(k)]
    seen = list(range(k))
    if kind == "gaps":
        rng.shuffle(seen)
        seen = seen[:max(1, k // 3)]
    if kind == "one":
        seen = [rng.randrange(k)]
    show = lambda x: " ".join("%.3f" % (round(max(-10, min(10, v)), 3) + 0.0) for v in x)
    out.append("%d %d %d %d %d %.2f" % (a, c, k, m, s, rate))
    for i in range(a):
        g = rng.choice(seen)
        out.append(show([rng.gauss(v, 1) for v in centre[g]]) + " %d" % (g + 1))
    for i in range(m):
        if kind == "gaps" and i % 2 == 0:
            g = rng.choice(seen)
            x = [-3 * v + rng.gauss(0, 1) for v in centre[g]]
        elif kind == "lost" or i % 3 == 2:
            x = [rng.gauss(0, 1) for _ in range(c)]
        else:
            x = [rng.gauss(v, 1) for v in centre[rng.randrange(k)]]
        out.append(show(x))
print("\n".join(out))
