import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, rounds, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for c in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    r = rounds if kind == "full" else rng.randint(0, rounds)
    a = rng.randint(1, 97)
    b = rng.randint(1, 98 - a)
    start = [a / 100, b / 100, (100 - a - b) / 100]
    out += ["%d %d" % (m, r), " ".join("%.4f" % x for x in start)]
    dead = 0.4 if kind == "holes" else 0.02
    for _ in range(m):
        one = rng.randint(1, 500) / 10000
        two = rng.randint(1, 4000) / 10000 if rng.random() < 0.7 else 0
        three = rng.randint(1, 10000) / 10000 if rng.random() < 0.4 else 0
        if kind == "coarse":
            one, two, three = [rng.choice([0, 0.25, 0.5, 1]) for _ in range(3)]
        if kind == "last":
            one, two, three = 0.0001, 0.0001 * rng.randint(0, 1), 1
        if rng.random() < dead:
            one = two = three = 0
        k = rng.choice([1, 2, 1000000]) if kind == "heavy" else rng.randint(1, 30)
        out.append("%d %.4f %.4f %.4f" % (k, one, two, three))
print("\n".join(out))
